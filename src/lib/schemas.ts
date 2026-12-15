import { z } from 'astro/zod';

export const categories = [
  'web',
  'infrastructure',
  'data-ai',
  'mobile',
  'security',
  'foundations',
] as const;

export const resourceSchema = z.object({
  type: z.enum(['article', 'video', 'docs', 'course', 'book']),
  title: z.string().min(1),
  url: z.url({ protocol: /^https$/ }),
});

export const roadmapSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.enum(categories),
  order: z.number().int(),
  sections: z
    .array(
      z.object({
        title: z.string().min(1),
        topics: z
          .array(
            z.object({
              id: z.string().regex(/^[a-z0-9-]+$/),
              title: z.string().min(1),
            }),
          )
          .min(1),
      }),
    )
    .min(1),
});

export const figureIcons = [
  'file',
  'gear',
  'browser',
  'server',
  'terminal',
  'database',
  'lock',
  'globe',
  'cloud',
  'code',
  'user',
  'box',
  'check',
  'warning',
  'phone',
] as const;

const figureItem = z.object({
  label: z.string().min(1),
  note: z.string().min(1).optional(),
  icon: z.enum(figureIcons).optional(),
});

/** A small hand-drawn style figure, written as a ```figure block inside a lesson so it can be translated. */
export const figureSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('flow'),
    caption: z.string().min(1),
    items: z.array(figureItem).min(2).max(7),
  }),
  z.object({
    type: z.literal('layers'),
    caption: z.string().min(1),
    items: z.array(figureItem).min(2).max(7),
  }),
  z.object({
    type: z.literal('compare'),
    caption: z.string().min(1),
    columns: z
      .array(
        z.object({
          title: z.string().min(1),
          items: z.array(z.string().min(1)).min(1).max(6),
        }),
      )
      .length(2),
  }),
]);

export const topicSchema = z.object({
  title: z.string().min(1),
  /** One or two sentences for the side panel. Without it the panel shows the whole text. */
  summary: z.string().min(1).optional(),
  resources: z.array(resourceSchema).min(1),
});

export const questionSchema = z
  .object({
    id: z.string().min(1),
    prompt: z.string().min(1),
    options: z.array(z.string().min(1)).min(2),
    answer: z.number().int().min(0),
    explanation: z.string().min(1),
    topicId: z.string().optional(),
  })
  .refine((q) => q.answer < q.options.length, {
    message: 'answer index is out of range',
  });

export const questionSetSchema = z.object({
  questions: z.array(questionSchema).min(1),
});

export const practiceSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  order: z.number().int(),
});

export type Figure = z.infer<typeof figureSchema>;
export type Roadmap = z.infer<typeof roadmapSchema>;
export type Topic = z.infer<typeof topicSchema>;
export type Question = z.infer<typeof questionSchema>;
export type QuestionSet = z.infer<typeof questionSetSchema>;
export type Practice = z.infer<typeof practiceSchema>;

// Translation overlays: only the words. Links, ids, answer positions and order stay with the English files.
export const roadmapTranslationSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  sections: z.array(
    z.object({
      title: z.string().min(1),
      topics: z.array(
        z.object({
          id: z.string().regex(/^[a-z0-9-]+$/),
          title: z.string().min(1),
        }),
      ),
    }),
  ),
});

export const topicTranslationSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1).optional(),
});

export const questionTranslationSchema = z.object({
  questions: z.array(
    z.object({
      id: z.string().min(1),
      prompt: z.string().min(1),
      options: z.array(z.string().min(1)).min(2),
      explanation: z.string().min(1),
    }),
  ),
});

export const practiceTranslationSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
});

export type RoadmapTranslation = z.infer<typeof roadmapTranslationSchema>;
export type TopicTranslation = z.infer<typeof topicTranslationSchema>;
export type QuestionTranslation = z.infer<typeof questionTranslationSchema>;
export type PracticeTranslation = z.infer<typeof practiceTranslationSchema>;
