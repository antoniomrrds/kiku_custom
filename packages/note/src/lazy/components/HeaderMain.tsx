import {
  createMemo,
  createUniqueId,
  ErrorBoundary,
  lazy,
  Match,
  Show,
  Suspense,
  Switch,
} from "solid-js";
import {
  useNavigationTransition,
  useThemeTransition,
} from "#/src/hooks/transition";
import { capitalize } from "#/src/lib/text";
import { useCardContext } from "#/src/contexts/CardContext";
import { useConfigContext } from "#/src/contexts/ConfigContext";
import { useGeneralContext } from "#/src/contexts/GeneralContext";
import { HeaderLayout } from "./HeaderLayout";
import { ArrowLeftIcon, BoltIcon, PaintbrushIcon } from "./Icons";
import { identifyDeck, LANGUAGE } from "#/src/lib/identifyDeck";
import { useAnkiFieldContext } from "#/src/contexts/AnkiFieldsContext";
import { LanguageKanji } from "#/src/lazy/components/LanguageKanji";
import { LanguageBadge } from "#/src/lazy/components/LanguageBadge";

// oxfmt-ignore
const LazyFrequency = lazy(() =>
  import("#/src/lazy/components/Frequency").then((module) => ({
    default: module.Frequency,
  })),
);

export function HeaderMain(props: { onExitNested?: () => void }) {
  const { $initialSide, nested, isMergePreview, $card } = useCardContext();
  const { $config, $isConfigOutOfSync } = useConfigContext();
  const { $ankiFields } = useAnkiFieldContext();

  const targetLanguage = createMemo(() => identifyDeck($ankiFields.Deck));

  const isJapanese = createMemo(
    () => targetLanguage()?.language === LANGUAGE.JAPANESE,
  );

  const { initialDarkMode, $preStartupTime, $startupTime } =
    useGeneralContext();

  const { navigate } = useNavigationTransition();
  const { $changeThemeNext } = useThemeTransition();

  return (
    <HeaderLayout>
      <div class="flex gap-1 sm:gap-2 items-center animate-fade-in-sm">
        <Switch>
          <Match when={nested}>
            <button
              on:click={props.onExitNested}
              on:touchend={(e) => e.stopPropagation()}
            >
              <ArrowLeftIcon class="size-5 cursor-pointer text-base-content-soft" />
            </button>
          </Match>

          <Match when={!nested}>
            <div class="relative">
              <div class="flex items-center">
                <button
                  on:click={() => {
                    navigate("settings", "forward", () =>
                      navigate("main", "back"),
                    );
                  }}
                  on:touchend={(e) => e.stopPropagation()}
                >
                  <BoltIcon class="size-5 text-base-content-soft cursor-pointer" />
                </button>
              </div>

              <Show when={$isConfigOutOfSync()}>
                <div class="status status-warning absolute top-0 right-0 translate-x-0.5 -translate-y-0.5"></div>
              </Show>
            </div>

            <Show when={$config.showTheme}>
              <button
                class="flex gap-1 sm:gap-2 items-center cursor-pointer"
                on:click={() => $changeThemeNext()}
                on:touchend={(e) => e.stopPropagation()}
              >
                <PaintbrushIcon class="size-5 cursor-pointer text-base-content-soft" />
                <span class="text-base-content-soft text-xs sm:text-sm">
                  {capitalize(
                    initialDarkMode ? $config.themeDark : $config.theme,
                  )}
                </span>
              </button>
            </Show>

            <Show when={$config.showStartupTime}>
              <div class="text-base-content-soft bg-warning/10 rounded-sm px-px sm:px-1 text-xs sm:text-sm">
                {Math.round($preStartupTime() + $startupTime())}
                {$preStartupTime() + $startupTime() !== 0 && "ms"}
              </div>
            </Show>
          </Match>
        </Switch>
      </div>

      <div class="flex gap-1 sm:gap-2 items-center">
        <Show when={!isMergePreview}>
          <Show when={$initialSide() === "front"}>
            <div class="flex items-center gap-2">
              <LanguageKanji kanji={targetLanguage()?.kanji} />

              <span class="text-base-content/30 text-xs">/</span>

              <LanguageBadge
                flag={targetLanguage()?.flag}
                language={targetLanguage()?.language}
              />
            </div>
          </Show>

          <Show when={isJapanese() && $initialSide() === "back"}>
            <div class="flex justify-end mb-0.5 sm:mb-2">
              {$card.ready && <LazyFrequency />}
            </div>
          </Show>
        </Show>
      </div>
    </HeaderLayout>
  );
}
