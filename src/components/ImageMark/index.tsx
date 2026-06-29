import React from 'react';

/**
 * ImageMark 占位组件（最小改动版）
 *
 * 说明：
 * - 你的 ProFile 里引用了 "../ImageMark"（相对 src/components/ProFile）。
 * - 但工程中缺少该模块会导致编译失败。
 * - 这里提供一个“空实现”确保构建通过，不改变任何业务行为。
 *
 * 后续如果你要做真正的图片标注/画框/涂鸦，可以在这里替换为真实实现。
 */
const ImageMark: React.FC<any> = () => null;

export default ImageMark;
