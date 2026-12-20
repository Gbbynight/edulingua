"use client";
import type { Sentence } from "@/lib/story-text";
import { PracticeDialog } from "@/components/pronunciation/PracticeDialog";
import { PronunciationPractice, type AiStatus } from "@/components/pronunciation/PronunciationPractice";
import { SENTENCE_SPLIT_VERSION } from "@/lib/story-text";

type Props = {
  slug: string;
  sentence: Sentence;
  wordIndex?: number;
  ai: AiStatus;
  onClose: () => void;
  onPracticeWord: (globalWordIndex: number) => void;
  onRecorded: () => void;
  stopPlayback: () => void;
};

/** Luyện đọc thành tiếng một câu (hoặc một từ) trong truyện – dùng thành phần “Chạm để Nói” chung. */
export function ReadAloudPanel({ slug, sentence, wordIndex, ai, onClose, onPracticeWord, onRecorded, stopPlayback }: Props) {
  const isWord = wordIndex !== undefined;
  const target = isWord ? sentence.words[wordIndex - sentence.startWord] : sentence.text;
  const extraFields: Record<string, string> = { sentenceIndex: String(sentence.index), split: String(SENTENCE_SPLIT_VERSION) };
  if (isWord) extraFields.wordIndex = String(wordIndex);
  return (
    <PracticeDialog title={isWord ? "Luyện phát âm từ" : `Luyện đọc câu ${sentence.index + 1}`} onClose={onClose}>
      <PronunciationPractice
        target={target}
        words={isWord ? [target] : sentence.words}
        ai={ai}
        endpoints={{
          record: `/api/v1/stories/${slug}/recordings`,
          extraFields,
          retry: (id) => `/api/v1/recordings/${id}/assess`,
          audio: (id) => `/api/v1/recordings/${id}/audio`,
          remove: (id) => `/api/v1/recordings/${id}`,
        }}
        onRecorded={onRecorded}
        onBeforeRecord={stopPlayback}
        onPracticeWord={(i) => onPracticeWord(sentence.startWord + i)}
      />
    </PracticeDialog>
  );
}
