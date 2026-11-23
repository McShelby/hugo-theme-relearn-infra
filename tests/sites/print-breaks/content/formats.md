---
title: Code Formats
weight: 6
---

Hugo writes code differently depending on its highlight options. Each of them, short and long.

Classes, no line numbers.

{{% sweep lines="8" %}}
Some introducing text.

````text
@CODE@
````
{{% /sweep %}}

{{% sweep lines="40" %}}
Some introducing text.

````text
@CODE@
````
{{% /sweep %}}

Inline styles.

{{% sweep lines="8" %}}
Some introducing text.

````text {noClasses=true}
@CODE@
````
{{% /sweep %}}

{{% sweep lines="40" %}}
Some introducing text.

````text {noClasses=true}
@CODE@
````
{{% /sweep %}}

Line numbers inline.

{{% sweep lines="8" %}}
Some introducing text.

````text {lineNos=inline}
@CODE@
````
{{% /sweep %}}

{{% sweep lines="40" %}}
Some introducing text.

````text {lineNos=inline}
@CODE@
````
{{% /sweep %}}

Line numbers in a table.

{{% sweep lines="8" %}}
Some introducing text.

````text {lineNos=table}
@CODE@
````
{{% /sweep %}}

{{% sweep lines="40" %}}
Some introducing text.

````text {lineNos=table}
@CODE@
````
{{% /sweep %}}

Line numbers in a table with inline styles.

{{% sweep lines="40" %}}
Some introducing text.

````text {lineNos=table noClasses=true}
@CODE@
````
{{% /sweep %}}

Marked lines.

{{% sweep lines="40" %}}
Some introducing text.

````text {hl_lines="1 2 20 39 40"}
@CODE@
````
{{% /sweep %}}

No highlighting inside of a tab and a box.

{{% sweep lines="40" %}}
{{< tabs >}}
{{% tab title="Handle" %}}
<pre><code>@CODE@</code></pre>
{{% /tab %}}
{{% tab title="Other" %}}
hidden
{{% /tab %}}
{{< /tabs >}}

{{< callout style="tip" title="Box-title" >}}
<pre><code>@CODE@</code></pre>
{{< /callout >}}
{{% /sweep %}}

No highlighting.

{{% sweep lines="8" %}}
Some introducing text.

<pre><code>@CODE@</code></pre>
{{% /sweep %}}

{{% sweep lines="40" %}}
Some introducing text.

<pre><code>@CODE@</code></pre>
{{% /sweep %}}
