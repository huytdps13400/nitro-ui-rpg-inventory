import { registerView, viewPropsSetters, type SharedViewProps } from 'react-nitro-renderer'
import { NativeFpsView } from './NativeFpsView.nitro'

export interface FpsProps extends SharedViewProps {
  jsFps?: number
}

declare module 'react-nitro-renderer' {
  interface ViewDefinitionMap {
    FpsView: { view: NativeFpsView; props: FpsProps }
  }
}

/** Frame-rate HUD. Set `jsFps` through `ref` to avoid re-rendering every reading. */
export const FpsView = registerView('FpsView', () => new NativeFpsView(), {
  ...viewPropsSetters,
  jsFps: (view, value) => { view.jsFps = value ?? 0 },
})
export type { NativeFpsView }
