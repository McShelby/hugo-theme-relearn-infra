---
title: Boxes
weight: 3
---

{{% sweep lines="8" %}}
{{< callout style="info" title="Box-title" >}}
Some text in front of the code.

````text
@CODE@
````
{{< /callout >}}

{{< details summary="Box-title collapsed" >}}
Content of the collapsed box.

A second paragraph of the collapsed box.
{{< /details >}}

> A quotation with enough text to take more than a single line on the sheet, so that it has some height to be kept together when it reaches the end of a sheet.
{{% /sweep %}}

{{% sweep lines="40" %}}
{{< callout style="tip" title="Box-title" >}}
Some text in front of long code that would fit on a sheet of its own.

````text
@CODE@
````
{{< /callout >}}
{{% /sweep %}}

{{% sweep lines="90" %}}
{{< callout style="tip" title="Box-title" >}}
Some text in front of code longer than a sheet.

````text
@CODE@
````
{{< /callout >}}
{{% /sweep %}}
