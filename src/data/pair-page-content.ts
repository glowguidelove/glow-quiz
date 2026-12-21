import type { PairPageDeepContent } from "@/data/ingredient-conflicts";
import { PAIR_CONTENT_BATCH_A } from "@/data/pair-content-batch-a";
import { PAIR_CONTENT_BATCH_B } from "@/data/pair-content-batch-b";
import { PAIR_CONTENT_BATCH_C } from "@/data/pair-content-batch-c";
import { PAIR_CONTENT_BATCH_D } from "@/data/pair-content-batch-d";

/**
 * Long-form pair-page copy merged onto seoPairPages at read time.
 * Split across batch files so content can be authored in parallel.
 */
export const PAIR_PAGE_CONTENT: Record<string, PairPageDeepContent> = {
  ...PAIR_CONTENT_BATCH_A,
  ...PAIR_CONTENT_BATCH_B,
  ...PAIR_CONTENT_BATCH_C,
  ...PAIR_CONTENT_BATCH_D,
};
