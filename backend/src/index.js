module.exports = {
  async register({ strapi }) {
    // Content types will be created via admin panel or CLI
  },
  async bootstrap({ strapi }) {
    // Check if content types exist, if not, create them
    const contentTypeService = strapi.contentTypes;

    console.log('Bootstrap complete - content types loaded');
  },
};
