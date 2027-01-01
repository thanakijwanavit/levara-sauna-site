// What assets/air.js takes from PixiJS: its WebGPU renderer, one mesh with a program of our own, pictures. Nothing of its text, sprites, films or WebGL side
import { extensions } from './node_modules/pixi.js/lib/extensions/Extensions.mjs'
import { MeshPipe } from './node_modules/pixi.js/lib/scene/mesh/shared/MeshPipe.mjs'
extensions.add(MeshPipe)
export { WebGPURenderer } from './node_modules/pixi.js/lib/rendering/renderers/gpu/WebGPURenderer.mjs'
export { Container } from './node_modules/pixi.js/lib/scene/container/Container.mjs'
export { Mesh } from './node_modules/pixi.js/lib/scene/mesh/shared/Mesh.mjs'
export { Geometry } from './node_modules/pixi.js/lib/rendering/renderers/shared/geometry/Geometry.mjs'
export { GpuProgram } from './node_modules/pixi.js/lib/rendering/renderers/gpu/shader/GpuProgram.mjs'
export { Shader } from './node_modules/pixi.js/lib/rendering/renderers/shared/shader/Shader.mjs'
export { UniformGroup } from './node_modules/pixi.js/lib/rendering/renderers/shared/shader/UniformGroup.mjs'
export { ImageSource } from './node_modules/pixi.js/lib/rendering/renderers/shared/texture/sources/ImageSource.mjs'
export { TextureStyle } from './node_modules/pixi.js/lib/rendering/renderers/shared/texture/TextureStyle.mjs'
export { VERSION } from './node_modules/pixi.js/lib/utils/const.mjs'
