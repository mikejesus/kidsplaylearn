# How to Create Beautiful Learning Guides

This guide shows you how to create visually stunning learning guides using our custom MDX components.

## Available Custom Components

### 1. Callout Boxes

Create attention-grabbing callout boxes in different styles:

```mdx
<Callout type="info">
This is an informational callout with a blue theme.
</Callout>

<Callout type="warning">
This is a warning callout with an amber theme.
</Callout>

<Callout type="tip">
This is a tip callout with a green theme.
</Callout>

<Callout type="success">
This is a success callout with an emerald theme.
</Callout>
```

### 2. Tip Box

Highlight important parenting or teaching tips:

```mdx
<TipBox title="Parent Tip">
This is an important tip for parents. It has a purple gradient background and stands out beautifully!
</TipBox>
```

### 3. Example Box

Show practical examples:

```mdx
<ExampleBox>
**Sample Conversation:**
- Parent: "How many apples do we have?"
- Child: "One, two, three! We have 3 apples!"
</ExampleBox>
```

### 4. Activity Cards

Create structured activity instructions:

```mdx
<ActivityCard
  title="Counting Game"
  age="3-5"
  materials={["10 blocks", "Bowl", "Timer"]}
>

**Instructions:**
1. Place blocks in a bowl
2. Have child count them
3. Mix them up and count again

**Skills:** One-to-one correspondence, number recognition

</ActivityCard>
```

### 5. Highlight Boxes

Add colorful highlight sections:

```mdx
<HighlightBox color="yellow">
Important information goes here! Available colors: yellow, green, blue, pink
</HighlightBox>
```

### 6. Quotes

Add inspirational or expert quotes:

```mdx
<Quote author="Maria Montessori">
The child who has felt a strong love for his surroundings and for all living creatures, will have no difficulty in learning the basics of math.
</Quote>
```

### 7. Step-by-Step Instructions

Create beautiful numbered steps:

```mdx
<Step number={1} title="Prepare Materials">
Gather all necessary items before starting the activity.
</Step>

<Step number={2} title="Introduce the Concept">
Explain what you'll be doing in simple terms.
</Step>

<Step number={3} title="Practice Together">
Work through the activity side-by-side.
</Step>
```

### 8. Feature Grid

Showcase multiple features in a grid:

```mdx
<FeatureGrid>
  <FeatureItem icon="🧠" title="Brain Development">
    Enhances cognitive skills and neural connections.
  </FeatureItem>
  <FeatureItem icon="🎯" title="Goal Setting">
    Teaches children to work toward objectives.
  </FeatureItem>
  <FeatureItem icon="❤️" title="Emotional Growth">
    Builds confidence and self-esteem.
  </FeatureItem>
</FeatureGrid>
```

### 9. Images with Captions

Add images with beautiful styling:

```mdx
<ImageWithCaption
  src="/images/guides/counting-blocks.jpg"
  alt="Child counting colorful blocks"
  caption="Hands-on counting with manipulatives"
  width={800}
  height={600}
/>
```

**Important:**
- Place images in `/public/images/guides/`
- Use descriptive file names: `math-counting-game.jpg`
- Optimize images before uploading (recommend under 500KB)
- Use .jpg for photos, .png for graphics with transparency

### 10. Checklist

Create visual checklists:

```mdx
<Checklist>
✓ Child can count to 10
✓ Child recognizes numerals 1-5
✓ Child shows one-to-one correspondence
✓ Child understands "more" and "less"
</Checklist>
```

### 11. Table of Contents

Add a sticky table of contents (optional, for long articles):

```mdx
<TableOfContents items={[
  { title: "Introduction", id: "introduction" },
  { title: "Getting Started", id: "getting-started" },
  { title: "Advanced Techniques", id: "advanced" },
]} />
```

## Image Guidelines

### Where to Store Images

All guide images should be stored in: `/public/images/guides/`

Example structure:
```
public/
  images/
    guides/
      math-counting.jpg
      science-experiment.jpg
      reading-activity.png
```

### How to Add Images

**Method 1: Using ImageWithCaption Component**
```mdx
<ImageWithCaption
  src="/images/guides/your-image.jpg"
  alt="Descriptive alt text for accessibility"
  caption="Optional caption text"
  width={800}
  height={600}
/>
```

**Method 2: Inline Images**
```mdx
![Alt text](/images/guides/your-image.jpg)
```

### Image Best Practices

1. **Optimize images** before uploading:
   - Max width: 1200px
   - Max file size: 500KB
   - Use JPG for photos, PNG for graphics

2. **Use descriptive file names**:
   - ✓ `preschool-counting-blocks.jpg`
   - ✗ `IMG_1234.jpg`

3. **Always include alt text** for accessibility

4. **Recommended image sizes**:
   - Header images: 1200x600px
   - In-content images: 800x600px
   - Small graphics: 400x300px

## Frontmatter Template

Every guide needs frontmatter at the top:

```mdx
---
title: "Your Catchy Guide Title"
description: "A compelling 1-2 sentence description for SEO and previews"
author: "BrainSprout Education Team"
date: "2026-02-08"
category: "Math Education"
readTime: "8 min read"
age: "3-12"
tags: ["math", "parenting", "education", "games"]
---
```

## Guide Structure Template

Here's a recommended structure for guides:

```mdx
---
frontmatter here
---

# Main Title

Introduction paragraph with engaging hook.

<Callout type="success">
Key takeaway or exciting preview
</Callout>

## Why This Matters

<FeatureGrid>
  <FeatureItem icon="🎯" title="Benefit 1">
    Description
  </FeatureItem>
  <!-- More features -->
</FeatureGrid>

## Main Content Section

<TipBox title="Important Tip">
Valuable advice for parents
</TipBox>

### Subsection with Activity

<ActivityCard
  title="Activity Name"
  age="3-5"
  materials={["Item 1", "Item 2"]}
>
Activity instructions here
</ActivityCard>

<ExampleBox>
Practical example of the activity in action
</ExampleBox>

## Step-by-Step Guide

<Step number={1} title="First Step">
Details here
</Step>

<Step number={2} title="Second Step">
Details here
</Step>

## Visual Content

<ImageWithCaption
  src="/images/guides/activity-photo.jpg"
  alt="Description"
  caption="Caption text"
/>

## Common Challenges

<HighlightBox color="yellow">
**Challenge:** Description
**Solution:** How to overcome it
</HighlightBox>

## Conclusion

Wrap-up paragraph with encouragement.

<Quote author="Expert Name">
Inspirational quote
</Quote>

---

**About the Author:** Brief bio
```

## Styling Tips

### Use Visual Hierarchy

1. **Main title (H1)**: One per page
2. **Section headers (H2)**: For major sections
3. **Subsection headers (H3)**: For subtopics
4. **Minor headers (H4)**: For small divisions

### Break Up Text

- Use custom components every 3-5 paragraphs
- Add images every 300-500 words
- Include white space for readability
- Use lists instead of long paragraphs when possible

### Add Color and Interest

- Mix different callout types
- Use emojis in titles and feature items
- Alternate between different component types
- Include colorful highlight boxes

## Common Patterns

### Activity-Heavy Guide

Use lots of ActivityCards interspersed with TipBoxes and ExampleBoxes.

### Concept-Heavy Guide

Use Steps, FeatureGrids, and Callouts to break down complex topics.

### Problem-Solving Guide

Use HighlightBoxes to present challenges and solutions.

## SEO Tips

1. **Use keywords naturally** in your title and first paragraph
2. **Include age ranges** in descriptions
3. **Add relevant tags** (max 5-7)
4. **Write compelling descriptions** (under 160 characters)
5. **Use descriptive headings** with keywords

## Publishing Checklist

Before publishing a guide:

- [ ] Frontmatter is complete and accurate
- [ ] Title is catchy and clear
- [ ] Description is compelling (under 160 chars)
- [ ] At least 3-5 custom components used
- [ ] Images are optimized and have alt text
- [ ] Age range is specified
- [ ] Reading time is estimated (250 words/minute)
- [ ] Content is well-structured with headings
- [ ] No spelling or grammar errors
- [ ] Links work correctly
- [ ] Guide appears in guides listing page

## Example: Adding Your Guide to the Listing

Update `/app/guides/page.tsx`:

```typescript
const guides = [
  {
    id: 'your-guide-slug', // Must match filename without .mdx
    title: 'Your Guide Title',
    description: 'Your description',
    category: 'Category Name',
    readTime: '8 min read',
    age: '3-12',
    icon: '🎯',
    tags: ['tag1', 'tag2', 'tag3'],
  },
  // ... other guides
];
```

## Need Help?

Check out `sample-enhanced-guide.mdx` for a complete example using all available components!

Happy guide writing! 🎉
