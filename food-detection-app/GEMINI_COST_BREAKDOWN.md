# Gemini 2.5 Flash - Cost Breakdown Analysis

This report outlines the projected monthly costs for the Food Detection App using the **Gemini 2.5 Flash** model.

## Usage Assumptions
- **Monthly Users:** 3
- **Scans per User / Day:** 10
- **Total Daily Scans:** 30
- **Average Days per Month:** 30
- **Total Monthly Scans:** **900**

## Token Estimation (Per Scan)
Each scan consists of an image and a detailed prompt.
- **Image Input:** ~258 tokens (Standard multimodal counting)
- **Text Prompt:** ~550 tokens (System instructions + context)
- **Model Response:** ~200 tokens (JSON output)
- **Total Tokens per Scan:** **~1,000 tokens**

---

## 1. Free Tier Analysis (Recommended)
Google provides a generous free tier for Gemini Flash models through Google AI Studio (for developers).

| Metric | Free Tier Limit | Your Usage | Status |
| :--- | :--- | :--- | :--- |
| **Requests Per Minute (RPM)** | 15 RPM | < 1 RPM | ✅ Well Within Limit |
| **Requests Per Day (RPD)** | 1,500 RPD | 30 RPD | ✅ Well Within Limit |
| **Tokens Per Minute (TPM)** | 1,000,000 TPM | ~1,000 TPM | ✅ Well Within Limit |

> [!IMPORTANT]
> **Total Monthly Cost on Free Tier: $0.00**
> At 30 scans per day, you are utilizing only **2%** of the daily free quota.

---

## 2. Paid Tier Analysis (Pay-As-You-Go)
If you switch to the Paid (Cloud Billing) tier for higher reliability or production scaling, the costs are roughly as follows:

### Unit Pricing (Projected 2026 Estimates)
- **Input:** $0.075 / 1 million tokens
- **Output:** $0.30 / 1 million tokens

### Monthly Calculation
1. **Total Input Tokens:** 900 scans × 800 input tokens = 720,000 tokens
   - Cost: $(720,000 / 1,000,000) × 0.075 = **$0.054**
2. **Total Output Tokens:** 900 scans × 200 output tokens = 180,000 tokens
   - Cost: $(180,000 / 1,000,000) × 0.30 = **$0.054**

**Total Paid Monthly Cost: ~$0.11**

---

## Summary
For your current scale (3 users @ 10 scans/day), the application will run **entirely for free** under the Gemini API Free Tier. Even if you were to move to the paid tier, the cost is negligible (around **$0.11 per month**).

> [!TIP]
> You can safely monitor your usage in the [Google AI Studio Console](https://aistudio.google.com/app/plan_and_billing) to ensure you stay within the free limits as your user base grows.
