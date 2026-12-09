---
---

# Usage

- [Table Structure](#table-structure)
  - [Header](#header)
  - [Column #1: Reference Part Number](#column-1-reference-part-number)
  - [Column #2: Number of Parts](#column-2-number-of-parts)
  - [Column #3: Colors](#column-3-colors)
  - [Column #4: Description](#column-4-description)
- [Merging Parts](#merging-parts)
  - [Merge Options](#merge-options)
- [Filtering Parts](#filtering-parts)
  - [Filter Options](#filter-options)

## Table Structure

Each row contains a single, unique reference part number and a group of actual parts from the inventory that resolve to this reference part.

All part numbers everywhere in the table are hyperlinks to the corresponding parts on Rebrickable.

### Header

The table consists of four columns:

1. **Reference Part Number**. The header is the total number of reference parts (total number of rows) in the table.
2. **Number of Parts** in the group. The header is the total number of parts in the whole inventory.
3. **Colors**. The header is an edit box which acts as a filter for the color names.
4. **Description**. The header is an edit box which acts as a filter for the part names.

Example:

![Example of the table header]({% link images/example_table_header.png %})

### Column #1: Reference Part Number

Each row contains a single, unique reference part number. They are unique because colors are always merged regardless of the merge options.

The process of resolving the reference part does not depend on the inventory, so the reference part may not even exist in it.

In fact, it may not exist at all. This is a common situation for prints and patterns. For example, [35074pr0003](https://rebrickable.com/parts/35074pr0003/) and [35074pr0009](https://rebrickable.com/parts/35074pr0009/) are both prints of the same part, but the unprinted part `35074` does not exist.

In such cases, even if the reference part does not exist, nothing prevents using it for merging parts anyway.

### Column #2: Number of Parts

Each row represents a group of parts with the same reference part. This column contains the number of parts in this group.

When there is more than one color in the group, the number of colors is appended to the number of parts. For example, "5 in 2 colors". Only unique colors are counted. For example, molds with the same color will not increase this number. So it may be less than the number of parts listed in the `Colors` column.

For example, the following group has five part_num/color combinations in the `Colors` column, but only three unique colors:

![Example when number of unique colors is less than total number of colors]({% link images/example_uniq_colors_lt_total.png %})

### Column #3: Colors

Each row contains images and color names for all parts in the group.

Each part number and color is listed there separately and includes its image and the number of parts in this color.

Parts are grouped by part number and relation type. So, for example, in the screenshot above, all colors of part `61408` are listed first, followed by all colors of part `33299b`.

Parts with the same part number are sorted by color (technical details: [`color_properties`](https://rbdb.ojuuji.com/#color_properties)). So the order of parts is consistent across all parts in the inventory.

### Column #4: Description

For each part in the group, this column contains the name of the part and the number of these parts in the inventory.

If there is more than one part number in the group, or if the part number differs from the reference part number in the first column, the description also includes the part number in square brackets (see the screenshot in `Column #2` above for an example).

When there are multiple part numbers, they are listed in the same order as in `Column #3`.

## Merging Parts

The same parts of different colors are merged unconditionally. Then, based on the merge options, additional part relationships are considered for merging.

Here is how this is done. When processing the parts list, every part is resolved to a so-called _reference part_. Then all parts with the same reference part are merged together.

A part is resolved to the reference part if it meets any of these criteria:

- It has a different color but the same part number as the reference part.
- It is a print, pattern, mold, or alternate of the reference part. This can be configured by the merge options.

For prints and patterns, the reference part is always the plain one.

Which part becomes the reference part in the case of molds and alternates is decided based on the part usage in sets and the years when it was used. Basically, it will be either the part with the most recent year or, if there are multiple parts with the same year, the one that is referenced in more sets (technical details: [`part_rels_resolved`](https://rbdb.ojuuji.com/#part_rels_resolved)).

### Merge Options

Merging is based on the part relationships data from Rebrickable. As a result, the merge options directly reflect some of the build matching options on Rebrickable.

Available merge options:

- **prints** and **patterns**. Rebrickable uses these relationships together in the build matching option _"Ignore printed and patterned part differences"_. In {{ site.title }} these are two separate options (it was just easier to do it this way).
- **molds**. Rebrickable uses this relation in the build matching option _"Ignore mold variations in parts"_.
- **alternates**. Rebrickable uses this relation in the build matching option _"Consider alternate parts that can usually be used as replacements, but are not always functionally compatible"_.
- **extra**. This enables extra relationships, not listed on Rebrickable (technical details: [`part_rels_extra`](https://rbdb.ojuuji.com/#part_rels_extra)). A particular relationship type from the extras is applied only if this type is generally enabled. For example, for extra mold relationships to be applied, you need to enable both the **molds** and **extra** options.

## Filtering Parts

Rows in the table can be filtered by color names and by part names, separately. The filter edit boxes are combined with the corresponding column headers.

The color filter only matches the color name. I.e. the number of parts in a particular color is ignored.

The part name filter matches the part name and the part number (both the reference part number and the original part number). Part numbers are matched only when the filter consists of a single word. And as with the color filter, the number of parts is ignored by this filter.

Filtering is case-insensitive.

Every word from the filter is matched separately. Text (i.e. the color name or the part name) is considered matched if it contains all words from the filter.

### Filter Options

The `Use smart matching` option, which is enabled by default, applies two additional constraints:

1. When matching the next word from the filter, it forbids reuse of text parts already matched by the previous words.
2. If a filter word is a number, it must match an entire word from the text.

Suppose you entered the part name filter "1 x 1". Without this option, the filtered results would include any part containing at least one "1" anywhere, e.g. `Axle Hose, Soft 12L` or `Plate 2 x 14`. However, with this option, a part name will match only if it contains two whole words "1":

|Example of "1 x 1" filter with smart matching|Example of "1 x 1" filter without smart matching|
|---|---|
|[![Example of "1 x 1" filter with smart matching]({% link images/example_filter_1_x_1_smart_on.png %})]({% link images/example_filter_1_x_1_smart_on.png %})|[![Example of "1 x 1" filter without smart matching]({% link images/example_filter_1_x_1_smart_off.png %})]({% link images/example_filter_1_x_1_smart_off.png %})|

By default, only the parts that match the filters are retained in the table. By setting the `Apply to groups instead of individual parts` option, this behavior can be changed to keep the whole part groups to which the matched parts belong. In other words, entire rows are left intact if they contain matched parts.
