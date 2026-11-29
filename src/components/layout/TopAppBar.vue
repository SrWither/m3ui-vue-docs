<script setup lang="ts">
import { computed, ref } from "vue";
import {
  MTopAppBar,
  MIconButton,
  MMenu,
  MTooltip,
  MIcon,
  useTheme,
  useColorPalette,
  useDevice,
  MColorPickerModal,
  MSegmentedButton,
} from "@m3ui-vue/m3ui-vue";
import { spotlightOpen } from "@/composables/useSpotlightSearch";
import {
  activeLocaleId,
  localeOptions,
  setSiteLocale,
} from "@/composables/useSiteLocale";
import { siteDirection, toggleSiteDirection } from "@/composables/useSiteDirection";
import {
  activeFontId,
  fontOptions,
  fontStack,
  loadFontPreviews,
  monoFontOptions,
  activeMonoFontId,
  setSiteFont,
  setSiteMonoFont,
} from "@/composables/useSiteFont";

defineEmits<{ menuClick: [] }>();

const { theme, cycle } = useTheme();
// The drawer is permanent from md (768px) up, so the menu button only shows below it
const { isMobile } = useDevice();
const { palette, palettes: paletteList, set: setPalette, seed, setSeed, contrast, setContrast } = useColorPalette();
const contrastOptions = [
  { value: 'standard', label: 'Default' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];
const contrastModel = computed({
  get: () => (contrast.value === 'system' ? 'standard' : contrast.value),
  set: (v: string) => setContrast(v as 'standard' | 'medium' | 'high'),
});

// "Your own color": the whole site's scheme generated from a seed (dynamic color)
const seedPickerOpen = ref(false);
const seedDraft = ref("#0b57d0");
function openSeedPicker() {
  if (seed.value) seedDraft.value = seed.value.seed;
  seedPickerOpen.value = true;
}

const themeIcon = computed(() => {
  if (theme.value === "dark") return "dark_mode";
  if (theme.value === "light") return "light_mode";
  return "brightness_auto";
});

const themeLabel = computed(() => {
  if (theme.value === "dark") return "Dark";
  if (theme.value === "light") return "Light";
  return "System";
});
</script>

<template>
  <MTopAppBar
    :navigation-icon="isMobile ? 'menu' : undefined"
    :bordered="true"
    @navigation="$emit('menuClick')"
  >
    <template #title>
      <div class="flex items-center gap-3">
        <span
          class="flex h-10 w-10 items-center justify-center rounded-full bg-primary-container text-on-primary-container"
        >
          <MIcon name="widgets" :size="22" />
        </span>

        <div class="leading-tight">
          <span class="text-title-medium font-medium text-on-surface">
            M3UI Vue
          </span>
          <p class="text-label-small text-on-surface-variant">Documentation</p>
        </div>
      </div>
    </template>

    <template #actions>
      <!-- Search -->
      <button
        type="button"
        class="me-1 hidden w-64 items-center justify-between gap-2 rounded-full border border-outline-variant bg-surface-container px-3 py-1.5 text-label-medium text-on-surface-variant transition-colors hover:bg-surface-container-high sm:flex"
        @click="spotlightOpen = true"
      >
        <span class="flex items-center gap-2">
          <MIcon name="search" :size="18" />
          <span>Search…</span>
        </span>

        <kbd
          class="rounded border border-outline-variant bg-surface px-1.5 py-0.5 font-mono text-label-small"
        >
          /
        </kbd>
      </button>

      <!-- Mobile search -->
      <MIconButton
        icon="search"
        label="Search"
        class="sm:hidden"
        @click="spotlightOpen = true"
      />

      <!-- Desktop actions -->
      <div class="hidden items-center sm:flex">
        <!-- Theme -->
        <MTooltip :text="`Theme: ${themeLabel}`">
          <MIconButton :icon="themeIcon" label="Toggle theme" @click="cycle" />
        </MTooltip>

        <!-- Reading direction -->
        <MTooltip :text="siteDirection === 'rtl' ? 'Direction: right to left' : 'Direction: left to right'">
          <MIconButton
            :icon="siteDirection === 'rtl' ? 'format_textdirection_r_to_l' : 'format_textdirection_l_to_r'"
            label="Toggle right-to-left layout"
            @click="toggleSiteDirection"
          />
        </MTooltip>

        <!-- Color palette -->
        <MMenu>
          <template #trigger="{ open }">
            <MIconButton
              icon="palette"
              label="Color palette"
              :class="open && 'bg-on-surface/8'"
            />
          </template>

          <div class="px-4 py-3">
            <p class="mb-3 text-label-large font-medium text-on-surface">
              Color palette
            </p>

            <div class="grid grid-cols-5 gap-2">
              <MTooltip v-for="p in paletteList" :key="p.id" :text="p.label">
                <button
                  type="button"
                  class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-150 hover:scale-110"
                  :class="[
                    palette === p.id
                      ? 'ring-2 ring-on-surface ring-offset-2 ring-offset-surface'
                      : '',
                    p.id === 'monochrome' ? 'bg-black dark:bg-white' : '',
                  ]"
                  :style="p.id === 'monochrome' ? {} : { backgroundColor: p.seed }"
                  @click="setPalette(p.id)"
                >
                  <MIcon
                    v-if="palette === p.id"
                    name="check"
                    :size="18"
                    :class="p.id === 'monochrome' ? 'text-white dark:text-black' : 'text-white'"
                  />
                </button>
              </MTooltip>
            </div>
            <button
              type="button"
              class="mt-3 flex w-full cursor-pointer items-center gap-3 rounded-lg px-1 py-1.5 text-start text-body-medium text-on-surface transition-colors hover:bg-on-surface/8"
              @click="openSeedPicker"
            >
              <span
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                :class="palette === 'seed' ? 'ring-2 ring-on-surface ring-offset-2 ring-offset-surface' : ''"
                :style="{ background: seed ? seed.seed : 'conic-gradient(#f44336, #ffeb3b, #4caf50, #00bcd4, #3f51b5, #e91e63, #f44336)' }"
              >
                <MIcon :name="palette === 'seed' ? 'check' : 'colorize'" :size="18" class="text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]" />
              </span>
              <span class="flex-1">Your own color…</span>
            </button>
            <p class="mb-2 mt-3 text-label-large font-medium text-on-surface">Contrast</p>
            <MSegmentedButton v-model="contrastModel" :options="contrastOptions" density="compact" />
          </div>
        </MMenu>
        <MColorPickerModal
          v-model="seedDraft"
          v-model:show="seedPickerOpen"
          title="Your own color"
          @update:model-value="setSeed($event)"
        />

        <!-- Font -->
        <MMenu>
          <template #trigger="{ open }">
            <MIconButton
              icon="text_fields"
              label="Font"
              :class="open && 'bg-on-surface/8'"
              @click="loadFontPreviews"
            />
          </template>

          <div class="w-[min(20rem,calc(100vw-2rem))] px-2 py-2">
            <p class="mb-1 px-2 text-label-large font-medium text-on-surface">
              Font
            </p>

            <div class="grid grid-cols-2">
              <button
                v-for="f in fontOptions"
                :key="f.id"
                type="button"
                class="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-2 text-start text-body-large transition-colors hover:bg-on-surface/8"
                :style="{ fontFamily: fontStack(f) }"
                @click="setSiteFont(f.id)"
              >
                <span class="truncate">{{ f.label }}</span>

                <MIcon
                  v-if="activeFontId === f.id"
                  name="check"
                  :size="18"
                  class="shrink-0 text-primary"
                />
              </button>
            </div>

            <div class="my-2 h-px bg-outline-variant" />

            <p class="mb-1 px-2 text-label-large font-medium text-on-surface">
              Code font
            </p>

            <div class="grid grid-cols-2">
              <button
                v-for="f in monoFontOptions"
                :key="f.id"
                type="button"
                class="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-2 text-start text-body-medium transition-colors hover:bg-on-surface/8"
                :style="{ fontFamily: fontStack(f, 'mono') }"
                @click="setSiteMonoFont(f.id)"
              >
                <span class="truncate">{{ f.label }}</span>

                <MIcon
                  v-if="activeMonoFontId === f.id"
                  name="check"
                  :size="18"
                  class="shrink-0 text-primary"
                />
              </button>
            </div>
          </div>
        </MMenu>

        <!-- Language -->
        <MMenu>
          <template #trigger="{ open }">
            <MIconButton
              icon="translate"
              label="Language"
              :class="open && 'bg-on-surface/8'"
            />
          </template>

          <div class="px-2 py-2">
            <p class="px-2 text-label-large font-medium text-on-surface">
              Language
            </p>

            <p class="mb-1 px-2 text-label-small text-on-surface-variant">
              Components only — this site's own text stays in English for now
            </p>

            <button
              v-for="l in localeOptions"
              :key="l.id"
              type="button"
              class="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-2 text-start text-body-medium transition-colors hover:bg-on-surface/8"
              @click="setSiteLocale(l.id)"
            >
              <span>{{ l.label }}</span>

              <MIcon
                v-if="activeLocaleId === l.id"
                name="check"
                :size="18"
                class="text-primary"
              />
            </button>
          </div>
        </MMenu>

        <!-- GitHub -->
        <MTooltip text="GitHub">
          <a
            href="https://github.com/SrWither/m3ui-vue"
            target="_blank"
            rel="noopener"
            class="flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-on-surface/8"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <path
                d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.607.069-.607 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.337-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.6 9.6 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"
              />
            </svg>
          </a>
        </MTooltip>
      </div>

      <!-- Mobile overflow menu -->
      <div class="sm:hidden">
        <MMenu>
          <template #trigger="{ open }">
            <MIconButton
              icon="more_vert"
              label="More options"
              :class="open && 'bg-on-surface/8'"
            />
          </template>

          <div class="min-w-64 px-2 py-2 flex flex-col">
            <!-- Theme -->
            <button
              type="button"
              class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-body-medium text-on-surface transition-colors hover:bg-on-surface/8"
              @click="cycle"
            >
              <MIcon :name="themeIcon" :size="20" />

              <span class="flex-1"> Theme </span>

              <span class="text-label-medium text-on-surface-variant">
                {{ themeLabel }}
              </span>
            </button>

            <!-- Reading direction -->
            <button
              type="button"
              class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-body-medium text-on-surface transition-colors hover:bg-on-surface/8"
              @click="toggleSiteDirection"
            >
              <MIcon :name="siteDirection === 'rtl' ? 'format_textdirection_r_to_l' : 'format_textdirection_l_to_r'" :size="20" />

              <span class="flex-1"> Direction </span>

              <span class="text-label-medium text-on-surface-variant">
                {{ siteDirection === 'rtl' ? 'RTL' : 'LTR' }}
              </span>
            </button>

            <!-- Language -->
            <MMenu>
              <template #trigger="{ open }">
                <button
                  type="button"
                  class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-body-medium text-on-surface transition-colors hover:bg-on-surface/8"
                  :class="open && 'bg-on-surface/8'"
                >
                  <MIcon name="translate" :size="20" />

                  <span class="flex-1"> Language </span>

                  <MIcon
                    name="chevron_right"
                    :size="18"
                    class="text-on-surface-variant"
                  />
                </button>
              </template>

              <div class="min-w-56 px-2 py-2">
                <p class="px-2 text-label-large font-medium text-on-surface">
                  Language
                </p>

                <p class="mb-1 px-2 text-label-small text-on-surface-variant">
                  Components only — this site's own text stays in English for
                  now
                </p>

                <button
                  v-for="l in localeOptions"
                  :key="l.id"
                  type="button"
                  class="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-2 text-start text-body-medium transition-colors hover:bg-on-surface/8"
                  @click="setSiteLocale(l.id)"
                >
                  <span>{{ l.label }}</span>

                  <MIcon
                    v-if="activeLocaleId === l.id"
                    name="check"
                    :size="18"
                    class="text-primary"
                  />
                </button>
              </div>
            </MMenu>

            <!-- Color palette -->
            <MMenu>
              <template #trigger="{ open }">
                <button
                  type="button"
                  class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-body-medium text-on-surface transition-colors hover:bg-on-surface/8"
                  :class="open && 'bg-on-surface/8'"
                >
                  <MIcon name="palette" :size="20" />

                  <span class="flex-1"> Color palette </span>

                  <MIcon
                    name="chevron_right"
                    :size="18"
                    class="text-on-surface-variant"
                  />
                </button>
              </template>

              <div class="px-4 py-3">
                <p class="mb-3 text-label-large font-medium text-on-surface">
                  Color palette
                </p>

                <div class="grid grid-cols-5 gap-2">
                  <MTooltip
                    v-for="p in paletteList"
                    :key="p.id"
                    :text="p.label"
                  >
                    <button
                      type="button"
                      class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-150 hover:scale-110"
                      :class="[
                        palette === p.id
                          ? 'ring-2 ring-on-surface ring-offset-2 ring-offset-surface'
                          : '',
                        p.id === 'monochrome' ? 'bg-black dark:bg-white' : '',
                      ]"
                      :style="p.id === 'monochrome' ? {} : { backgroundColor: p.seed }"
                      @click="setPalette(p.id)"
                    >
                      <MIcon
                        v-if="palette === p.id"
                        name="check"
                        :size="18"
                        :class="p.id === 'monochrome' ? 'text-white dark:text-black' : 'text-white'"
                      />
                    </button>
                  </MTooltip>
                </div>
                <button
                  type="button"
                  class="mt-3 flex w-full cursor-pointer items-center gap-3 rounded-lg px-1 py-1.5 text-start text-body-medium text-on-surface transition-colors hover:bg-on-surface/8"
                  @click="openSeedPicker"
                >
                  <span
                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    :class="palette === 'seed' ? 'ring-2 ring-on-surface ring-offset-2 ring-offset-surface' : ''"
                    :style="{ background: seed ? seed.seed : 'conic-gradient(#f44336, #ffeb3b, #4caf50, #00bcd4, #3f51b5, #e91e63, #f44336)' }"
                  >
                    <MIcon :name="palette === 'seed' ? 'check' : 'colorize'" :size="18" class="text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]" />
                  </span>
                  <span class="flex-1">Your own color…</span>
                </button>
                <p class="mb-2 mt-3 text-label-large font-medium text-on-surface">Contrast</p>
                <MSegmentedButton v-model="contrastModel" :options="contrastOptions" density="compact" />
              </div>
            </MMenu>

            <!-- Font -->
            <MMenu>
              <template #trigger="{ open }">
                <button
                  type="button"
                  class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-body-medium text-on-surface transition-colors hover:bg-on-surface/8"
                  :class="open && 'bg-on-surface/8'"
                  @click="loadFontPreviews"
                >
                  <MIcon name="text_fields" :size="20" />

                  <span class="flex-1"> Font </span>

                  <MIcon
                    name="chevron_right"
                    :size="18"
                    class="text-on-surface-variant"
                  />
                </button>
              </template>

              <div class="w-[min(20rem,calc(100vw-2rem))] px-2 py-2">
                <p class="mb-1 px-2 text-label-large font-medium text-on-surface">
                  Font
                </p>

                <div class="grid grid-cols-2">
                  <button
                    v-for="f in fontOptions"
                    :key="f.id"
                    type="button"
                    class="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-2 text-start text-body-large transition-colors hover:bg-on-surface/8"
                    :style="{ fontFamily: fontStack(f) }"
                    @click="setSiteFont(f.id)"
                  >
                    <span class="truncate">{{ f.label }}</span>

                    <MIcon
                      v-if="activeFontId === f.id"
                      name="check"
                      :size="18"
                      class="shrink-0 text-primary"
                    />
                  </button>
                </div>

                <div class="my-2 h-px bg-outline-variant" />

                <p class="mb-1 px-2 text-label-large font-medium text-on-surface">
                  Code font
                </p>

                <div class="grid grid-cols-2">
                  <button
                    v-for="f in monoFontOptions"
                    :key="f.id"
                    type="button"
                    class="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-2 text-start text-body-medium transition-colors hover:bg-on-surface/8"
                    :style="{ fontFamily: fontStack(f, 'mono') }"
                    @click="setSiteMonoFont(f.id)"
                  >
                    <span class="truncate">{{ f.label }}</span>

                    <MIcon
                      v-if="activeMonoFontId === f.id"
                      name="check"
                      :size="18"
                      class="shrink-0 text-primary"
                    />
                  </button>
                </div>
              </div>
            </MMenu>

            <div class="my-1 h-px bg-outline-variant" />

            <!-- GitHub -->
            <a
              href="https://github.com/SrWither/m3ui-vue"
              target="_blank"
              rel="noopener"
              class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-body-medium text-on-surface transition-colors hover:bg-on-surface/8"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="currentColor"
              >
                <path
                  d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.607.069-.607 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.337-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.6 9.6 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"
                />
              </svg>

              <span class="flex-1"> GitHub </span>

              <MIcon
                name="open_in_new"
                :size="18"
                class="text-on-surface-variant"
              />
            </a>
          </div>
        </MMenu>
      </div>
    </template>
  </MTopAppBar>
</template>
