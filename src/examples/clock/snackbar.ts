// The shell's MScaffold snackbar, handed down to the views
import type { InjectionKey } from 'vue'
import type { ScaffoldSnackbarOptions, ScaffoldSnackbarResult } from '@m3ui-vue/m3ui-vue'

export type Snackbar = (message: string, options?: ScaffoldSnackbarOptions) => Promise<ScaffoldSnackbarResult>
export const SNACKBAR: InjectionKey<Snackbar> = Symbol('chime-snackbar')
