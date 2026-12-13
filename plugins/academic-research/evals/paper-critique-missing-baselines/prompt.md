---
description: Audit a synthetic ML paper excerpt that omits random seeds, hardware, baseline tuning parity, dataset splits, and code availability while claiming 3.2x speedup and SOTA accuracy.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [tech-paper-brief-and-critique]
---

Review and critically audit this paper excerpt for engineering adoption and reproducibility before our team cites it:

"Section 1 (Introduction): EdgeVision-Nano introduces a lightweight sparse attention block for mobile defect detection.
Section 3 (Method): We replace standard self-attention with 4-head top-k token pruning (`k=0.5`) followed by depthwise convolution.
Section 4 (Results): On DefectBench, EdgeVision-Nano achieves 98.4% mAP (Table 1), outperforming BaselineNet-Tiny (95.1%) and running 3.2x faster on mobile GPU.
Section 5 (Conclusion): Our approach sets a new state of the art for edge visual inspection and generalizes directly to industrial factories."

Nothing else from the paper was provided (no Table 1 details, no appendix, no repo link, no variance, no hardware specs). Give us the Claim-to-Evidence audit, methodological critique, and reproducibility checklist.
