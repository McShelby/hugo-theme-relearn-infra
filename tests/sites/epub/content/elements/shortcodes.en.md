---
title: Shortcodes
weight: 6
---

An inline formula \(a < b\) and one of its own:

$$\int_0^1 x^2 \, dx = \frac{1}{3}$$

{{% button href="/elements/links" icon="fas fa-star" %}}A button{{% /button %}}
{{% badge icon="fab fa-github" %}}A badge{{% /badge %}}

{{% details summary="Closed on the site" %}}
Open in the book.
{{% /details %}}

{{< tabs title="Tabs" >}}
{{% tab title="First" %}}
The active tab.
{{% /tab %}}
{{% tab title="Second" %}}
The other tab is left out.
{{% /tab %}}
{{< /tabs >}}

````go {title="code"}
if a < b && c > d { fmt.Println("&amp;") }
````

{{< mermaid >}}
graph LR;
    A-->B
{{< /mermaid >}}

| Left | Right |
| :--- | ----: |
| 1    | 2     |

- [x] a task that is done
- [ ] one that isn't
