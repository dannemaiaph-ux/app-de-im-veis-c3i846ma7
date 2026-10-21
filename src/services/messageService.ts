import pb from '@/lib/pocketbase/client'
import { Message } from '@/types/property'

export const messageService = {
  /**
   * Send a new message of interest to the property seller
   */
  async send(data: {
    propertyId: string
    sellerId: string
    content: string
    buyerName?: string
    buyerPhone?: string
  }): Promise<Message> {
    const currentUser = pb.authStore.record
    if (!currentUser) {
      throw new Error('Você precisa estar autenticado para enviar uma mensagem.')
    }

    const payload = {
      property: data.propertyId,
      sender: currentUser.id,
      seller: data.sellerId,
      content: data.content,
      buyer_name: data.buyerName || currentUser.name || currentUser.email,
      buyer_phone: data.buyerPhone || '',
    }

    return await pb.collection('messages').create<Message>(payload)
  },

  /**
   * List messages received by seller (where current user is seller)
   */
  async listReceived(): Promise<Message[]> {
    const currentUser = pb.authStore.record
    if (!currentUser) return []

    return await pb.collection('messages').getFullList<Message>({
      filter: `seller = "${currentUser.id}"`,
      sort: '-created',
      expand: 'property,sender',
    })
  },

  /**
   * List messages sent by current user (buyer)
   */
  async listSent(): Promise<Message[]> {
    const currentUser = pb.authStore.record
    if (!currentUser) return []

    return await pb.collection('messages').getFullList<Message>({
      filter: `sender = "${currentUser.id}"`,
      sort: '-created',
      expand: 'property,seller',
    })
  },

  /**
   * List conversation messages for a specific property between seller and buyer
   */
  async listByProperty(propertyId: string): Promise<Message[]> {
    const currentUser = pb.authStore.record
    if (!currentUser) return []

    return await pb.collection('messages').getFullList<Message>({
      filter: `property = "${propertyId}" && (sender = "${currentUser.id}" || seller = "${currentUser.id}")`,
      sort: 'created',
      expand: 'property,sender,seller',
    })
  },

  /**
   * Mark a message as read
   */
  async markAsRead(id: string): Promise<Message> {
    return await pb.collection('messages').update<Message>(id, { is_read: true })
  },

  /**
   * Delete a message
   */
  async delete(id: string): Promise<boolean> {
    return await pb.collection('messages').delete(id)
  },
}
