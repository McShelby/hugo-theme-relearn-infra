---
title: Tabs
weight: 1
---

## Identical Sets

{{< tabs title="Same" >}}
{{< tab title="One" >}}
Same content.
{{< /tab >}}
{{< tab title="Two" >}}
Same content.
{{< /tab >}}
{{< /tabs >}}

{{< tabs title="Same" >}}
{{< tab title="One" >}}
Same content.
{{< /tab >}}
{{< tab title="Two" >}}
Same content.
{{< /tab >}}
{{< /tabs >}}

## Nested Sets

{{< tabs >}}
{{< tab title="Outer" >}}
{{< tabs >}}
{{< tab title="Inner" >}}
Same content.
{{< /tab >}}
{{< /tabs >}}
{{< /tab >}}
{{< tab title="Other" >}}
{{< tabs >}}
{{< tab title="Inner" >}}
Same content.
{{< /tab >}}
{{< /tabs >}}
{{< /tab >}}
{{< /tabs >}}

## Single Tabs

{{< tab title="Alone" >}}
Same content.
{{< /tab >}}

{{< tab title="Alone" >}}
Same content.
{{< /tab >}}

## In Details

{{< details summary="First" >}}
{{< tabs title="Same" >}}
{{< tab title="One" >}}
Same content.
{{< /tab >}}
{{< /tabs >}}
{{< /details >}}

{{< details summary="Second" >}}
{{< tabs title="Same" >}}
{{< tab title="One" >}}
Same content.
{{< /tab >}}
{{< /tabs >}}
{{< /details >}}
