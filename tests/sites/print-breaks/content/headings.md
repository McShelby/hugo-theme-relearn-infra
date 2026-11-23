---
title: Headings
weight: 4
---

{{% sweep %}}
## Heading-keep text

A paragraph with enough text to take more than a single line on the sheet, so that a heading in front of it has something to stay together with when both reach the end of a sheet. It goes on for a while to take a few lines.

### Heading-keep nested

#### Heading-keep deeper

Another paragraph directly below two headings in a row.
{{% /sweep %}}

{{% sweep lines="8" %}}
## Heading-keep code

````text
@CODE@
````
{{% /sweep %}}

{{% sweep lines="8" %}}
## Heading-keep tab

{{< tabs >}}
{{% tab title="Handle" %}}
{{% codelines 8 %}}
{{% /tab %}}
{{< /tabs >}}
{{% /sweep %}}

{{% sweep %}}
## Heading-keep table

| Col-A | Col-B |
|-------|-------|
| row-01 | one |
| row-02 | two |
{{% /sweep %}}
