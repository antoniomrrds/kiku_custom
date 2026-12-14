import { createMemo, For, Match, Show, Switch } from "solid-js";
import { parseHtml } from "#/src/lib/dom";
import { extractKanji } from "#/src/lib/kana";
import { parseFurigana } from "#/src/lib/parse-furigana";
import { useAnkiFieldContext } from "#/src/contexts/AnkiFieldsContext";
import { useCardContext } from "#/src/contexts/CardContext";

export function Expression() {
  const { $ankiFields } = useAnkiFieldContext();
  const { $initialSide, $isInitialSide } = useCardContext();

  const $doc = createMemo(() => parseHtml($ankiFields.ExpressionFurigana));

  const $isRuby = createMemo(() => $doc().querySelector("ruby"));

  const $furiganaData = createMemo(() =>
    parseFurigana($isRuby() ? "" : $ankiFields.ExpressionFurigana),
  );

  const $hasKanji = createMemo(
    () => extractKanji($ankiFields.Expression).length > 0,
  );

  function ExpressionRuby() {
    return (
      <For each={Array.from($doc().body.childNodes)}>
        {(node) => <RenderNode node={node} />}
      </For>
    );
  }

  function ExpressionNoFurigana() {
    return (
      <ruby>
        {$ankiFields.Expression}

        <Show when={$ankiFields.ExpressionReading && $hasKanji()}>
          <rt>{$ankiFields.ExpressionReading}</rt>
        </Show>
      </ruby>
    );
  }

  function ExpressionFurigana() {
    return (
      <For each={$furiganaData()}>
        {(item) => (
          <Switch>
            <Match when={item.type === "ruby" && item}>
              {(rubyItem) => (
                <ruby>
                  {rubyItem().text.trim()}

                  <Show when={rubyItem().reading.trim() !== ""}>
                    <rt>{rubyItem().reading}</rt>
                  </Show>
                </ruby>
              )}
            </Match>

            <Match when={item.type === "text" && item}>
              {item.text.trim()}
            </Match>
          </Switch>
        )}
      </For>
    );
  }

  return (
    <Switch>
      <Match when={$initialSide() === "front" && $isInitialSide()}>
        {$ankiFields.Expression}
      </Match>

      <Match when={$isRuby()}>
        <ExpressionRuby />
      </Match>

      <Match
        when={
          $furiganaData().length === 0 ||
          !$ankiFields.ExpressionFurigana.includes("[")
        }
      >
        <ExpressionNoFurigana />
      </Match>

      <Match when={true}>
        <ExpressionFurigana />
      </Match>
    </Switch>
  );
}

function RenderNode(props: { node: Node }) {
  const node = props.node;

  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent;
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null;
  }

  const element = node as HTMLElement;
  const tagName = element.tagName.toLowerCase();

  switch (tagName) {
    case "ruby":
      return (
        <ruby>
          <For each={Array.from(element.childNodes)}>
            {(child) => <RenderNode node={child} />}
          </For>
        </ruby>
      );

    case "rt":
      return <rt>{element.textContent}</rt>;

    case "rp":
      return <rp>{element.textContent}</rp>;

    case "rb":
      return (
        <For each={Array.from(element.childNodes)}>
          {(child) => <RenderNode node={child} />}
        </For>
      );

    default:
      return <span innerHTML={element.outerHTML} />;
  }
}
