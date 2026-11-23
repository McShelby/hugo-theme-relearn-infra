---
title: Text in Frames
weight: 7
---

A single paragraph stays together.

{{% sweep %}}
{{< callout style="info" title="Box-title" >}}
<p>para-001 of 1 with enough text to take more than a single line on the sheet, so that it has some height to be kept together when it reaches the end of a sheet. It goes on for a while to take a few lines, and then some more to be sure that it does.</p>
{{< /callout >}}
{{% /sweep %}}

Several paragraphs in a callout that would fit on a sheet start right where they are.

{{% sweep %}}
{{< callout style="info" title="Box-title" >}}
{{< paragraphs 24 >}}
{{< /callout >}}
{{% /sweep %}}

The same in a tab.

{{% sweep %}}
{{< tabs >}}
{{% tab title="Handle" %}}
{{< paragraphs 25 >}}
{{% /tab %}}
{{% tab title="Other" %}}
hidden
{{% /tab %}}
{{< /tabs >}}
{{% /sweep %}}

The same in a quote.

{{% sweep %}}
<blockquote>
{{< paragraphs 26 >}}
</blockquote>
{{% /sweep %}}

A callout longer than a sheet.

{{% sweep %}}
{{< callout style="tip" title="Box-title" >}}
{{< paragraphs 70 >}}
{{< /callout >}}
{{% /sweep %}}
