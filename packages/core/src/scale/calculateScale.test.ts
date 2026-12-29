import { describe, expect, it } from 'vitest';
import { calculateScale } from './calculateScale';

describe('calculateScale', () => {
  it('contain：取较小缩放系数，完整显示', () => {
    const result = calculateScale({ width: 1280, height: 720 }, { width: 1920, height: 1080 });
    expect(result.scaleX).toBeCloseTo(0.6667, 4);
    expect(result.scaleY).toBeCloseTo(0.6667, 4);
    expect(result.scale).toBeCloseTo(0.6667, 4);
    // 等宽高比时无留白
    expect(result.offsetLeft).toBeCloseTo(0, 4);
    expect(result.offsetTop).toBeCloseTo(0, 4);
  });

  it('contain：宽高比不一致时留白居中', () => {
    // 容器 1600×900，设计稿 1920×1080 → sx≈0.8333, sy≈0.8333；换容器宽 1600 高 1080
    const result = calculateScale({ width: 1600, height: 1080 }, { width: 1920, height: 1080 });
    expect(result.scale).toBeCloseTo(1600 / 1920, 6);
    expect(result.offsetLeft).toBeCloseTo(0, 4);
    expect(result.offsetTop).toBeCloseTo((1080 - 1080 * (1600 / 1920)) / 2, 6);
  });

  it('cover：取较大缩放系数，铺满容器', () => {
    // sx = 0.5, sy = 0.75 → cover 取 0.75
    const result = calculateScale(
      { width: 960, height: 810 },
      { width: 1920, height: 1080 },
      'cover',
    );
    expect(result.scale).toBeCloseTo(0.75, 6);
    expect(result.offsetLeft).toBeCloseTo((960 - 1920 * 0.75) / 2, 6);
  });

  it('width：按容器宽度缩放', () => {
    const result = calculateScale(
      { width: 960, height: 810 },
      { width: 1920, height: 1080 },
      'width',
    );
    expect(result.scale).toBeCloseTo(0.5, 6);
  });

  it('height：按容器高度缩放', () => {
    const result = calculateScale(
      { width: 960, height: 810 },
      { width: 1920, height: 1080 },
      'height',
    );
    expect(result.scale).toBeCloseTo(0.75, 6);
  });

  it('容器或设计稿尺寸为 0 时不产生异常缩放', () => {
    const result = calculateScale({ width: 0, height: 0 }, { width: 1920, height: 1080 });
    expect(result.scale).toBe(0);
    expect(Number.isFinite(result.offsetLeft)).toBe(true);

    const degenerate = calculateScale({ width: 1920, height: 1080 }, { width: 0, height: 0 });
    expect(Number.isFinite(degenerate.scale)).toBe(true);
  });

  it('默认模式为 contain', () => {
    const result = calculateScale({ width: 960, height: 810 }, { width: 1920, height: 1080 });
    expect(result.scale).toBeCloseTo(0.5, 6);
  });
});
