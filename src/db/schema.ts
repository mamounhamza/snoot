import { sql } from "drizzle-orm";
import {
  bigint, boolean, check, date, index, integer, jsonb, pgTable, primaryKey, text, timestamp, uniqueIndex,
} from "drizzle-orm/pg-core";
import { CONCENTRATIONS, LABELS, SEGMENTS, type Family, type Occasion, type Season } from "@/domain/labels";
import { CLOSENESS } from "@/domain/dupes";
import { NO_NOTES, type NotePyramid } from "@/domain/notes";
import { REACTIONS, type Choice, type Reaction } from "@/domain/ranking";

const moment = (name: string) => timestamp(name, { withTimezone: true });

// Tables owned by Better Auth. The property names must match what the library expects.

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: moment("created_at").notNull().defaultNow(),
  updatedAt: moment("updated_at").notNull().defaultNow(),
});

/** Every personal table uses this, so deleting a user deletes everything they made. */
const ownerId = () => text("user_id").notNull().references(() => user.id, { onDelete: "cascade" });

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  token: text("token").notNull().unique(),
  expiresAt: moment("expires_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: ownerId(),
  createdAt: moment("created_at").notNull().defaultNow(),
  updatedAt: moment("updated_at").notNull().defaultNow(),
}, (table) => [index("session_user").on(table.userId)]);

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: ownerId(),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: moment("access_token_expires_at"),
  refreshTokenExpiresAt: moment("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: moment("created_at").notNull().defaultNow(),
  updatedAt: moment("updated_at").notNull().defaultNow(),
}, (table) => [index("account_user").on(table.userId)]);

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: moment("expires_at").notNull(),
  createdAt: moment("created_at").notNull().defaultNow(),
  updatedAt: moment("updated_at").notNull().defaultNow(),
}, (table) => [index("verification_identifier").on(table.identifier)]);

export const rateLimit = pgTable("rate_limit", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
});

// Tables owned by the app.

export const profile = pgTable("profile", {
  userId: ownerId().primaryKey(),
  handle: text("handle").notNull().unique(),
  isPublic: boolean("is_public").notNull().default(false),
  // Extras on a public page. Both start off, because the page itself only promises the ranked list.
  showWishlist: boolean("show_wishlist").notNull().default(false),
  showWears: boolean("show_wears").notNull().default(false),
});

export const fragrance = pgTable("fragrance", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  concentration: text("concentration", { enum: CONCENTRATIONS }),
  segment: text("segment", { enum: SEGMENTS }),
  families: jsonb("families").$type<Family[]>().notNull().default([]),
  seasons: jsonb("seasons").$type<Season[]>().notNull().default([]),
  occasions: jsonb("occasions").$type<Occasion[]>().notNull().default([]),
  notes: jsonb("notes").$type<NotePyramid>().notNull().default(NO_NOTES),
  // An ordinary US price seen while researching. Prices drift, so pages say "about" and when it was checked.
  priceUsd: integer("price_usd"),
  sizeMl: integer("size_ml"),
  /** Where the notes came from. Null means nobody has checked them. */
  sourceUrl: text("source_url"),
  /** Where the price came from. */
  priceUrl: text("price_url"),
  needsReview: boolean("needs_review").notNull().default(false),
  status: text("status", { enum: ["approved", "pending", "rejected"] }).notNull(),
  // An approved submission belongs to the catalog, so it outlives the account that sent it.
  submittedBy: text("submitted_by").references(() => user.id, { onDelete: "set null" }),
  createdAt: moment("created_at").notNull().defaultNow(),
}, (table) => [index("fragrance_status").on(table.status)]);

const fragranceId = (name = "fragrance_id") =>
  text(name).notNull().references(() => fragrance.id, { onDelete: "cascade" });

/** "People say B smells like A." Always points from the expensive one to the cheaper one. */
export const dupe = pgTable("dupe", {
  originalId: fragranceId("original_id"),
  dupeId: fragranceId("dupe_id"),
  closeness: text("closeness", { enum: CLOSENESS }).notNull(),
  difference: text("difference"),
  sources: jsonb("sources").$type<string[]>().notNull(),
}, (table) => [
  primaryKey({ columns: [table.originalId, table.dupeId] }),
  index("dupe_of").on(table.dupeId),
  check("not_its_own_dupe", sql`${table.originalId} <> ${table.dupeId}`),
]);

export const collectionItem = pgTable("collection_item", {
  id: text("id").primaryKey(),
  userId: ownerId(),
  fragranceId: fragranceId(),
  label: text("label", { enum: LABELS }).notNull(),
  // Both are set once the item is ranked, and both are empty before that.
  reaction: text("reaction", { enum: REACTIONS }),
  position: integer("position"),
  // When it last got its place. Friends see new rankings in this order.
  rankedAt: moment("ranked_at"),
  notes: text("notes"),
  pricePaidCents: integer("price_paid_cents"),
  seasons: jsonb("seasons").$type<Season[]>().notNull().default([]),
  occasions: jsonb("occasions").$type<Occasion[]>().notNull().default([]),
  createdAt: moment("created_at").notNull().defaultNow(),
}, (table) => [
  uniqueIndex("one_item_per_fragrance").on(table.userId, table.fragranceId),
  index("item_fragrance").on(table.fragranceId),
  check("ranked_items_are_complete", sql`(${table.reaction} is null) = (${table.position} is null)`),
  check("wanted_items_are_unranked", sql`${table.label} <> 'want' or ${table.position} is null`),
]);

/** What was there before, so a finished ranking can be undone. */
export interface UndoRecord {
  previousPlace: { reaction: Reaction; index: number } | null;
  previousRankedAt?: string | null;
  previousVotes: { opponentId: string; winnerId: string | null }[];
}

export const rankingSession = pgTable("ranking_session", {
  userId: ownerId().primaryKey(),
  fragranceId: fragranceId(),
  reaction: text("reaction", { enum: REACTIONS }).notNull(),
  // The group as it looked at the start. If the list changes meanwhile, the answers no longer fit.
  group: jsonb("group_ids").$type<string[]>().notNull(),
  choices: jsonb("choices").$type<Choice[]>().notNull().default([]),
  status: text("status", { enum: ["active", "placed"] }).notNull(),
  undo: jsonb("undo").$type<UndoRecord>(),
});

export const matchupVote = pgTable("matchup_vote", {
  userId: ownerId(),
  lowId: fragranceId("low_id"),
  highId: fragranceId("high_id"),
  winnerId: fragranceId("winner_id"),
  votedAt: moment("voted_at").notNull().defaultNow(),
}, (table) => [
  // One vote per person per pair. The sorted-pair check makes a reversed duplicate impossible.
  primaryKey({ columns: [table.userId, table.lowId, table.highId] }),
  index("vote_pair").on(table.lowId, table.highId),
  // Compare bytes, like JavaScript does, instead of the database's language rules.
  check("pair_is_sorted", sql`${table.lowId} collate "C" < ${table.highId} collate "C"`),
  check("winner_is_in_pair", sql`${table.winnerId} in (${table.lowId}, ${table.highId})`),
]);

export const wear = pgTable("wear", {
  userId: ownerId(),
  fragranceId: fragranceId(),
  wornOn: date("worn_on", { mode: "string" }).notNull(),
}, (table) => [primaryKey({ columns: [table.userId, table.fragranceId, table.wornOn] })]);

/** One person follows another. Two people who follow each other are friends, and only friends can pass scents on. */
export const follow = pgTable("follow", {
  userId: ownerId(),
  followedId: text("followed_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  createdAt: moment("created_at").notNull().defaultNow(),
}, (table) => [
  primaryKey({ columns: [table.userId, table.followedId] }),
  index("follow_followed").on(table.followedId),
  check("not_following_yourself", sql`${table.userId} <> ${table.followedId}`),
]);

/** "Good nose": one person likes where another ranked a scent. */
export const goodNose = pgTable("good_nose", {
  userId: ownerId(),
  rankedById: text("ranked_by_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  fragranceId: fragranceId(),
  createdAt: moment("created_at").notNull().defaultNow(),
}, (table) => [
  primaryKey({ columns: [table.userId, table.rankedById, table.fragranceId] }),
  index("good_nose_for").on(table.rankedById),
]);

/** A scent one friend thinks another should try. There is no message with it, on purpose. */
export const passedScent = pgTable("passed_scent", {
  userId: ownerId(),
  toId: text("to_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  fragranceId: fragranceId(),
  createdAt: moment("created_at").notNull().defaultNow(),
}, (table) => [
  primaryKey({ columns: [table.userId, table.toId, table.fragranceId] }),
  index("passed_to").on(table.toId),
]);

export const scentList = pgTable("scent_list", {
  id: text("id").primaryKey(),
  userId: ownerId(),
  title: text("title").notNull(),
  isPublic: boolean("is_public").notNull().default(false),
  createdAt: moment("created_at").notNull().defaultNow(),
}, (table) => [index("list_owner").on(table.userId)]);

export const scentListItem = pgTable("scent_list_item", {
  listId: text("list_id").notNull().references(() => scentList.id, { onDelete: "cascade" }),
  fragranceId: fragranceId(),
  addedAt: moment("added_at").notNull().defaultNow(),
}, (table) => [primaryKey({ columns: [table.listId, table.fragranceId] })]);

export const actionLimit = pgTable("action_limit", {
  userId: ownerId(),
  action: text("action").notNull(),
  windowStart: bigint("window_start", { mode: "number" }).notNull(),
  count: integer("count").notNull(),
}, (table) => [primaryKey({ columns: [table.userId, table.action] })]);
