---
# The taxonomy page's own listing, set by front matter: any value there takes
# it off the letter groups in columns of a taxonomy, and its terms are then
# listed by the title shown in reverse - Sea, Port, Drift Ice.
params:
  pages:
    orderby: linktitle desc

# Every term page below inherits an order by weight, which for Harbour reads
# Lantern, Anchor, Anchorage, Compass rather than the alphabetical default.
cascade:
  - params:
      pages:
        orderby: weight
---
