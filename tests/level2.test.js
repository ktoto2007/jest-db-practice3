require('./tests.init')
const {User, Category, Product, Order, OrderItem} = require('../src/models/index')
const { ValidationError, UniqueConstraintError, ForeignKeyConstraintError} = require('sequelize');

describe('level2', () => {
  test('11, 12, 14', async () => {
    const user = await User.create({name: 'Nikitos', email: 'nikita@yandex.ru'})
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const product = await category.createProduct({name: 'Cola', sku: 'CL-324', price: 10, stock: 50})
    const order = await Order.create({totalAmount: 1, userId: user.id})
    await OrderItem.create({quantity: 1, unitPrice: 10, productId: product.id, orderId: order.id})
    await OrderItem.create({quantity: 3, unitPrice: 10, productId: product.id, orderId: order.id})
    await user.destroy()
    await expect(Order.count({where: {userId: user.id}})).resolves.toBe(0)
    await expect(OrderItem.count({where: {orderId: order.id}})).resolves.toBe(0)
    await expect(Category.count()).resolves.toBe(1)
    await expect(Product.count()).resolves.toBe(1)
  })
  test('13', async () => {
    const user = await User.create({name: 'Nikitos', email: 'nikita@yandex.ru'})
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const product = await category.createProduct({name: 'Cola', sku: 'CL-324', price: 10, stock: 50})
    const order = await Order.create({totalAmount: 1, userId: user.id})
    await OrderItem.bulkCreate([
      {quantity: 1, unitPrice: 10, productId: product.id, orderId: order.id}, 
      {quantity: 3, unitPrice: 10, productId: product.id, orderId: order.id}, 
      {quantity: 4, unitPrice: 10, productId: product.id, orderId: order.id}
    ])
    await order.destroy()
    await expect(OrderItem.count({where: {orderId: order.id}})).resolves.toBe(0)
  })
  test('15', async () => {
    const user1 = await User.create({name: 'Nikitos', email: 'nikita@yandex.ru'})
    const user2 = await User.create({name: 'Maks', email: 'maks@yandex.ru'})
    const order1 = await Order.create({totalAmount: 1, userId: user1.id})
    const order2 = await Order.create({totalAmount: 1, userId: user2.id})
    await user1.destroy()
    await expect(Order.count({where: {userId: user1.id}})).resolves.toBe(0)
    await expect(Order.count({where: {userId: user2.id}})).resolves.toBe(1)
  })
})