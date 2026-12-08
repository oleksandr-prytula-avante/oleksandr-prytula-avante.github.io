import {
  NAME_TYPING_START_EXTRA_DELAY_MS,
  ORANGE_LINE_REVEAL_DURATION_MS,
  TAG_REVEAL_DURATION_MS,
  TAG_REVEAL_STAGGER_MS,
} from "./animations";
import { COMMON_SKILL_TAGS } from "./skillTags";

export const ENGINEERING_TOOLKIT_COLON_TRIM_INDEX = -1;
export const ENGINEERING_TOOLKIT_COLON_EXTRA_LENGTH = 1;
export const DEFAULT_CHAR_COUNT = 0;
export const ENABLED_TAB_INDEX = 0;
export const DISABLED_TAB_INDEX = -1;

export const NAME_TYPING_START_DELAY_MS =
  ORANGE_LINE_REVEAL_DURATION_MS + NAME_TYPING_START_EXTRA_DELAY_MS;
// The prompt only starts typing after the tag wall finishes its
// one-by-one reveal, hence the delay is derived from the tag count.
export const NEED_MORE_DETAILS_START_DELAY_MS =
  (COMMON_SKILL_TAGS.length - 1) * TAG_REVEAL_STAGGER_MS +
  TAG_REVEAL_DURATION_MS;
