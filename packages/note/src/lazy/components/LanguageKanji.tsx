type Props = {
  kanji?: string;
};

export function LanguageKanji(props: Props) {
  return (
    <div class="flex items-center gap-1.5 rounded-full bg-primary border border-primary/20 px-2.5 py-1">
      <span class="text-xs font-semibold text-primary-content">
        {props.kanji}
      </span>
    </div>
  );
}
