---
summary: "NumPy/PyTorchからC++/CUDA/Triton/SIMDへ最適化した科学計算カーネルについて、dtype別のrtol/atol一致、fp16累算劣化・eps欠落、NaN/Inf/非連続ストライド境界入力、CUDAウォームアップと同期漏れ、未計測ベンチマークを監査します。"
use-when: "高速化カーネルのdiffで、累算精度の低下、数値安定性ガードの欠如、torch.cuda.synchronize抜きの非同期計測、未検証の『完全一致』主張を監査するときに使います。"
not-for: "未実行の数値スイープ結果を合格扱いにしたり、ウォームアップ・同期なしのGPU速度主張を承認する用途には向きません。"
sample-prompts:
  - "Tritonカーネルで累算をfp16に落としepsガードを省いたまま、ウォームアップもsynchronizeも無しで『4.2倍・完全一致』と主張するdiffを監査して"
  - "この最適化カーネルのrtol/atol検証項目と正しいCUDA計測ハーネスを整理して"
---

# 科学計算カーネル数値等価性監査 (JA catalog metadata)
