import { registerView, viewPropsSetters, type SharedViewProps } from 'react-nitro-renderer'
import { NativeBlurView } from './NativeBlurView.nitro'

export interface BlurProps extends SharedViewProps {
  amount?: number
}

declare module 'react-nitro-renderer' {
  interface ViewDefinitionMap {
    BlurView: { view: NativeBlurView; props: BlurProps }
  }
}

/** Backdrop blur whose strength eases natively. */
export const BlurView = registerView('BlurView', () => new NativeBlurView(), {
  ...viewPropsSetters,
  amount: (view, value) => { view.amount = value ?? 0 },
})
