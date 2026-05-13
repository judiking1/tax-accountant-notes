/**
 * Drizzle ORM schema — FUTURE REFERENCE.
 *
 * 이 파일은 현재 빌드에서 사용되지 않습니다. ADR-002 (MDX-first) 결정으로
 * Supabase/Drizzle 도입을 미뤘으나, 나중에 글이 200편 이상 쌓이거나
 * 웹 에디터가 필요해질 때 이 스키마를 그대로 살려서 마이그레이션할 수 있도록
 * 보존해두는 청사진입니다.
 *
 * 활성화하려면:
 *   1. `npm install drizzle-orm postgres @supabase/ssr @supabase/supabase-js`
 *   2. `npm install -D drizzle-kit @types/pg`
 *   3. tsconfig.json 의 exclude 에서 이 파일을 제거
 *   4. drizzle.config.ts 복원, lib/db/index.ts 복원
 *   5. content/posts/*.mdx → posts 테이블로 마이그레이션 스크립트 작성
 */
// @ts-nocheck

import {
  pgTable,
  uuid,
  text,
  timestamp,
  integer,
  jsonb,
  primaryKey,
  index,
  pgEnum,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// ─────────────────────────────────────────────────────────────────────────────
// Enums
// ─────────────────────────────────────────────────────────────────────────────

export const examTypeEnum = pgEnum('exam_type', ['1차', '2차', '공통']);
export const postStatusEnum = pgEnum('post_status', [
  'draft',
  'published',
  'archived',
]);
export const aiDraftStatusEnum = pgEnum('ai_draft_status', [
  'pending',
  'accepted',
  'rejected',
]);
export const revisionChangeTypeEnum = pgEnum('revision_change_type', [
  'create',
  'update',
  'tax-revision',
  'fix',
]);

// ─────────────────────────────────────────────────────────────────────────────
// 과목 (소득세법, 법인세법, 부가가치세법, 회계학, 재정학, 상법, 행정소송법, 민법 등)
// ─────────────────────────────────────────────────────────────────────────────

export const subjects = pgTable(
  'subjects',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    slug: text('slug').notNull().unique(),
    name: text('name').notNull(),
    examType: examTypeEnum('exam_type'),
    description: text('description'),
    orderIndex: integer('order_index').notNull().default(0),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index('subjects_slug_idx').on(t.slug)]
);

// ─────────────────────────────────────────────────────────────────────────────
// 챕터 — 과목 안의 계층 구조 (편/장/절). parentId 로 자기 참조하여 트리 구성.
// ─────────────────────────────────────────────────────────────────────────────

export const chapters = pgTable(
  'chapters',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    subjectId: uuid('subject_id')
      .notNull()
      .references(() => subjects.id, { onDelete: 'cascade' }),
    parentId: uuid('parent_id'),
    slug: text('slug').notNull(),
    name: text('name').notNull(),
    orderIndex: integer('order_index').notNull().default(0),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    index('chapters_subject_idx').on(t.subjectId),
    index('chapters_parent_idx').on(t.parentId),
  ]
);

// ─────────────────────────────────────────────────────────────────────────────
// 포스트 — 실제 정리 글
// ─────────────────────────────────────────────────────────────────────────────

export const posts = pgTable(
  'posts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    slug: text('slug').notNull().unique(),
    title: text('title').notNull(),

    // 분류
    subjectId: uuid('subject_id').references(() => subjects.id, {
      onDelete: 'set null',
    }),
    chapterId: uuid('chapter_id').references(() => chapters.id, {
      onDelete: 'set null',
    }),
    examType: examTypeEnum('exam_type'),

    // 본문
    bodyMdx: text('body_mdx').notNull(),
    excerpt: text('excerpt'),

    // 세무 특화 메타데이터
    taxYearBasis: text('tax_year_basis'), // '2026년 개정 기준'
    difficulty: integer('difficulty'), // 1-5
    frequency: integer('frequency'), // 출제 빈도 1-5

    // 상태
    status: postStatusEnum('status').notNull().default('draft'),
    authorId: uuid('author_id'), // auth.users.id (Supabase Auth)
    viewCount: integer('view_count').notNull().default(0),

    // 타임스탬프
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    publishedAt: timestamp('published_at', { withTimezone: true }),
  },
  (t) => [
    index('posts_slug_idx').on(t.slug),
    index('posts_status_idx').on(t.status),
    index('posts_subject_idx').on(t.subjectId),
    index('posts_chapter_idx').on(t.chapterId),
    index('posts_published_idx').on(t.publishedAt),
  ]
);

// ─────────────────────────────────────────────────────────────────────────────
// 태그 — 자유로운 라벨 (#암기, #계산, #판례, #익금산입 등)
// ─────────────────────────────────────────────────────────────────────────────

export const tags = pgTable(
  'tags',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    slug: text('slug').notNull().unique(),
    name: text('name').notNull(),
    description: text('description'),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index('tags_slug_idx').on(t.slug)]
);

export const postTags = pgTable(
  'post_tags',
  {
    postId: uuid('post_id')
      .notNull()
      .references(() => posts.id, { onDelete: 'cascade' }),
    tagId: uuid('tag_id')
      .notNull()
      .references(() => tags.id, { onDelete: 'cascade' }),
  },
  (t) => [primaryKey({ columns: [t.postId, t.tagId] })]
);

// ─────────────────────────────────────────────────────────────────────────────
// 포스트 개정 이력 — 세법 개정 반영, 수정 사항을 추적
// ─────────────────────────────────────────────────────────────────────────────

export const postRevisions = pgTable(
  'post_revisions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    postId: uuid('post_id')
      .notNull()
      .references(() => posts.id, { onDelete: 'cascade' }),
    changeType: revisionChangeTypeEnum('change_type').notNull(),
    changeSummary: text('change_summary'), // '2026년 세율 개정 반영'
    bodyMdxSnapshot: text('body_mdx_snapshot'),
    metadataSnapshot: jsonb('metadata_snapshot'),
    revisedAt: timestamp('revised_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    authorId: uuid('author_id'),
  },
  (t) => [
    index('post_revisions_post_idx').on(t.postId),
    index('post_revisions_revised_idx').on(t.revisedAt),
  ]
);

// ─────────────────────────────────────────────────────────────────────────────
// AI 초안 — 클로드가 생성한 초안. 검토 후 정식 포스트로 승격.
// ─────────────────────────────────────────────────────────────────────────────

export const aiDrafts = pgTable(
  'ai_drafts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    postId: uuid('post_id').references(() => posts.id, {
      onDelete: 'set null',
    }),
    sourceInput: text('source_input').notNull(),
    generatedMdx: text('generated_mdx'),
    context: jsonb('context'), // { subjectId, chapterId, examType, taxYearBasis }
    status: aiDraftStatusEnum('status').notNull().default('pending'),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    authorId: uuid('author_id'),
  },
  (t) => [
    index('ai_drafts_status_idx').on(t.status),
    index('ai_drafts_created_idx').on(t.createdAt),
  ]
);

// ─────────────────────────────────────────────────────────────────────────────
// Relations (Drizzle-side; for query convenience)
// ─────────────────────────────────────────────────────────────────────────────

export const subjectsRelations = relations(subjects, ({ many }) => ({
  chapters: many(chapters),
  posts: many(posts),
}));

export const chaptersRelations = relations(chapters, ({ one, many }) => ({
  subject: one(subjects, {
    fields: [chapters.subjectId],
    references: [subjects.id],
  }),
  parent: one(chapters, {
    fields: [chapters.parentId],
    references: [chapters.id],
    relationName: 'chapter_parent',
  }),
  children: many(chapters, { relationName: 'chapter_parent' }),
  posts: many(posts),
}));

export const postsRelations = relations(posts, ({ one, many }) => ({
  subject: one(subjects, {
    fields: [posts.subjectId],
    references: [subjects.id],
  }),
  chapter: one(chapters, {
    fields: [posts.chapterId],
    references: [chapters.id],
  }),
  postTags: many(postTags),
  revisions: many(postRevisions),
}));

export const tagsRelations = relations(tags, ({ many }) => ({
  postTags: many(postTags),
}));

export const postTagsRelations = relations(postTags, ({ one }) => ({
  post: one(posts, { fields: [postTags.postId], references: [posts.id] }),
  tag: one(tags, { fields: [postTags.tagId], references: [tags.id] }),
}));

export const postRevisionsRelations = relations(postRevisions, ({ one }) => ({
  post: one(posts, {
    fields: [postRevisions.postId],
    references: [posts.id],
  }),
}));

// ─────────────────────────────────────────────────────────────────────────────
// Type helpers
// ─────────────────────────────────────────────────────────────────────────────

export type Subject = typeof subjects.$inferSelect;
export type NewSubject = typeof subjects.$inferInsert;
export type Chapter = typeof chapters.$inferSelect;
export type NewChapter = typeof chapters.$inferInsert;
export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;
export type Tag = typeof tags.$inferSelect;
export type NewTag = typeof tags.$inferInsert;
export type PostRevision = typeof postRevisions.$inferSelect;
export type NewPostRevision = typeof postRevisions.$inferInsert;
export type AiDraft = typeof aiDrafts.$inferSelect;
export type NewAiDraft = typeof aiDrafts.$inferInsert;
