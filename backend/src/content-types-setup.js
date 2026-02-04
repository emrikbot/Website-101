module.exports = {
  register({ strapi }) {
    const extensionService = strapi.plugin('content-type-builder');

    // Create category content type
    extensionService.contentType('category').configure({
      displayName: 'Category',
      singularName: 'category',
      pluralName: 'categories',
      collectionName: 'categories',
      description: 'Project and service categories',
      draftAndPublish: false,
      attributes: {
        name: {
          type: 'string',
          required: true,
        },
        description: {
          type: 'text',
        },
        icon: {
          type: 'string',
        },
        order: {
          type: 'integer',
          default: 0,
        },
      },
    });
  },

  bootstrap({ strapi }) {
    console.log('Strapi started');
  },
};
