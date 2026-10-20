migrate(
  (app) => {
    const usersCol = app.findCollectionByNameOrId('_pb_users_auth_')
    // Allow authenticated users to view profiles of sellers/buyers (e.g. name, id)
    usersCol.listRule = "@request.auth.id != ''"
    usersCol.viewRule = "@request.auth.id != ''"
    app.save(usersCol)

    // 1. Properties collection
    const properties = new Collection({
      name: 'properties',
      type: 'base',
      listRule: '', // Public can list properties
      viewRule: '', // Public can view property details
      createRule: "@request.auth.id != ''", // Auth users can create
      updateRule: "@request.auth.id != '' && seller = @request.auth.id", // Only owner can update
      deleteRule: "@request.auth.id != '' && seller = @request.auth.id", // Only owner can delete
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'text', required: true },
        {
          name: 'type',
          type: 'select',
          required: true,
          values: ['casa', 'apartamento', 'terreno', 'comercial', 'cobertura', 'chacara'],
          maxSelect: 1,
        },
        { name: 'price', type: 'number', required: false, min: 0 },
        { name: 'city', type: 'text', required: true },
        { name: 'state', type: 'text', required: true },
        { name: 'neighborhood', type: 'text', required: false },
        { name: 'address', type: 'text', required: false },
        { name: 'bedrooms', type: 'number', required: false, min: 0 },
        { name: 'bathrooms', type: 'number', required: false, min: 0 },
        { name: 'area', type: 'number', required: false, min: 0 },
        { name: 'parking_spots', type: 'number', required: false, min: 0 },
        {
          name: 'images',
          type: 'file',
          required: false,
          maxSelect: 8,
          maxSize: 10485760,
          mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
        },
        {
          name: 'seller',
          type: 'relation',
          required: true,
          collectionId: '_pb_users_auth_',
          cascadeDelete: true,
          maxSelect: 1,
        },
        {
          name: 'status',
          type: 'select',
          required: true,
          values: ['disponivel', 'negociando', 'vendido'],
          maxSelect: 1,
        },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
      indexes: [
        'CREATE INDEX idx_prop_seller ON properties (seller)',
        'CREATE INDEX idx_prop_type ON properties (type)',
        'CREATE INDEX idx_prop_price ON properties (price)',
        'CREATE INDEX idx_prop_city ON properties (city)',
        'CREATE INDEX idx_prop_status ON properties (status)',
        'CREATE INDEX idx_prop_created ON properties (created DESC)',
      ],
    })
    app.save(properties)

    // 2. Messages collection
    // buyer is @request.auth.id when sending
    // property relates to properties
    const messages = new Collection({
      name: 'messages',
      type: 'base',
      // Can list/view if user is the sender (buyer/sender) or seller of the property
      listRule:
        "@request.auth.id != '' && (sender = @request.auth.id || seller = @request.auth.id)",
      viewRule:
        "@request.auth.id != '' && (sender = @request.auth.id || seller = @request.auth.id)",
      createRule: "@request.auth.id != '' && sender = @request.auth.id",
      updateRule: null, // Immutable messages
      deleteRule:
        "@request.auth.id != '' && (sender = @request.auth.id || seller = @request.auth.id)",
      fields: [
        {
          name: 'property',
          type: 'relation',
          required: true,
          collectionId: properties.id,
          cascadeDelete: true,
          maxSelect: 1,
        },
        {
          name: 'sender',
          type: 'relation',
          required: true,
          collectionId: '_pb_users_auth_',
          cascadeDelete: true,
          maxSelect: 1,
        },
        {
          name: 'seller',
          type: 'relation',
          required: true,
          collectionId: '_pb_users_auth_',
          cascadeDelete: true,
          maxSelect: 1,
        },
        { name: 'content', type: 'text', required: true },
        { name: 'buyer_phone', type: 'text', required: false },
        { name: 'buyer_name', type: 'text', required: false },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
      indexes: [
        'CREATE INDEX idx_msg_property ON messages (property)',
        'CREATE INDEX idx_msg_sender ON messages (sender)',
        'CREATE INDEX idx_msg_seller ON messages (seller)',
        'CREATE INDEX idx_msg_created ON messages (created ASC)',
      ],
    })
    app.save(messages)
  },
  (app) => {
    try {
      const messages = app.findCollectionByNameOrId('messages')
      app.delete(messages)
    } catch (_) {}

    try {
      const properties = app.findCollectionByNameOrId('properties')
      app.delete(properties)
    } catch (_) {}
  },
)
