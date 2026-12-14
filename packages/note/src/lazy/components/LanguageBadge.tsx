import { Show } from "solid-js";
import { flagUrl } from "#/src/lib/identifyDeck";
import { capitalize } from "#/src/lib/text";

type Props = {
  flag?: string;
  language?: string;
};

export function LanguageBadge(props: Props) {
  return (
    <div class="flex items-center gap-1.5 rounded-full bg-secondary border border-secondary/20 px-2.5 py-1">
      <Show when={props.flag}>
        {(flag) => (
          <img
            src={flagUrl(flag())}
            alt=""
            class="size-4 rounded-full object-cover"
            loading="lazy"
          />
        )}
      </Show>

      <span class="text-xs font-medium text-secondary-content">
        {capitalize(props.language ?? "")}
      </span>
    </div>
  );
}
