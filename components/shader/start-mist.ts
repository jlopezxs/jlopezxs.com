import { clock, effect, frameLoop, init, surface } from "vgpu"
import type { FrameLoopHandle } from "vgpu"

import mistShader from "@/components/shader/mist.wgsl"

type MistOptions = {
  isDark: boolean
}

export function startMist(
  canvas: HTMLCanvasElement,
  options: MistOptions,
): () => void {
  let disposed = false
  let loop: FrameLoopHandle | undefined
  let gpu: Awaited<ReturnType<typeof init>> | undefined

  void (async () => {
    gpu = await init()
    if (disposed) {
      gpu.dispose()
      return
    }

    const canvasSurface = surface(gpu, canvas, { dpr: [1, 1.5] })
    const mist = effect(gpu, mistShader, {
      label: "mist",
      set: {
        params: {
          time: 0,
          speed: 0.35,
          isDark: options.isDark ? 1 : 0,
        },
      },
    })

    const time = clock(gpu)
    loop = frameLoop(gpu, (frame) => {
      mist.set({
        params: {
          time: time.time,
          speed: 0.35,
          isDark: options.isDark ? 1 : 0,
        },
      })
      frame.pass(canvasSurface, mist)
    })
  })()

  return () => {
    disposed = true
    loop?.stop()
    gpu?.dispose()
  }
}