---
title: Tables
weight: 1
---

{{% sweep %}}
| Col-A | Col-B | Col-C |
|-------|-------|-------|
| row-01 | one | A cell with enough text to take more than a single line on the sheet, so that a row has some height to be kept together when it reaches the end of a sheet. |
| row-02 | two | short |
| row-03 | three | A cell with enough text to take more than a single line on the sheet, so that a row has some height to be kept together when it reaches the end of a sheet. |
| row-04 | four | short |
| row-05 | five | A cell with enough text to take more than a single line on the sheet, so that a row has some height to be kept together when it reaches the end of a sheet. |
| row-06 | six | short |
{{% /sweep %}}

{{% sweep %}}
<table>
<thead><tr><th>Col-A</th><th>Col-B</th><th>Col-C</th></tr></thead>
<tbody>
<tr><td rowspan="3">merged-01</td><td>one</td><td>short</td></tr>
<tr><td>two</td><td>A cell with enough text to take more than a single line on the sheet, so that a row has some height to be kept together.</td></tr>
<tr><td>three</td><td>short</td></tr>
<tr><td>row-04</td><td colspan="2">merged across two columns</td></tr>
<tr><td>row-05</td><td>five</td><td rowspan="2">merged-02</td></tr>
<tr><td>row-06</td><td>six</td></tr>
</tbody>
</table>
{{% /sweep %}}
