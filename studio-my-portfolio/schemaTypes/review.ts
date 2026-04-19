import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'review',
  title: 'Review',
  type: 'document',
  fields: [
    defineField({
      name: 'reviewerName',
      title: 'Reviewer Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'reviewText',
      title: 'Review Text',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'freelancingPlatform',
      title: 'Freelancing Platform',
      type: 'string',
      description: "e.g. 'Mostaql'",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'platformLink',
      title: 'Platform Link',
      type: 'url',
      validation: (Rule) => Rule.required().uri({scheme: ['http', 'https']}),
    }),
  ],
  preview: {
    select: {
      title: 'reviewerName',
      subtitle: 'freelancingPlatform',
    },
  },
})
