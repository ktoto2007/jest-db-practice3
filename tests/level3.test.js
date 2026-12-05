require('./tests.init')
const {User, Category, Product, Order, OrderItem} = require('../src/models/index')
const { ValidationError, UniqueConstraintError, ForeignKeyConstraintError } = require('sequelize');

describe('level3', () => {
  test('16', async () => {
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const product = await Product.create({name: 'Cola', sku: 'CL-324', price: 10, stock: 50, categoryId: category.id})
    await expect(category.destroy()).rejects.toThrow(ForeignKeyConstraintError)
  })
  test('17', async () => {
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const product = await Product.create({name: 'Cola', sku: 'CL-324', price: 10, stock: 50, categoryId: category.id})
    await product.destroy()
    await category.destroy()
    await expect(Category.count()).resolves.toBe(0)
  })
  test('18', async () => {
    const user = await User.create({name: 'Nikitos', email: 'nikita@yndex.ru'})
    const order = await Order.create({totalAmount: 1, userId: user.id})
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const product = await Product.create({name: 'Cola', sku: 'CL-324', price: 10, stock: 50, categoryId: category.id})
    const orderItem = await OrderItem.create({quantity: 10, unitPrice: 10, orderId: order.id, productId: product.id})
    await expect(product.destroy()).rejects.toThrow(ForeignKeyConstraintError)
  })
  test('19', async () => {
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const product = await Product.create({name: 'Cola', sku: 'CL-324', price: 10, stock: 50, categoryId: category.id})
    await product.destroy()
    await expect(Product.count()).resolves.toBe(0)
  })
  test('20', async () => {
    const user = await User.create({name: 'Nikitos', email: 'nikita@yndex.ru'})
    const order = await Order.create({totalAmount: 1, userId: user.id})
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const product = await Product.create({name: 'Cola', sku: 'CL-324', price: 10, stock: 50, categoryId: category.id})
    const orderItem = await OrderItem.create({quantity: 10, unitPrice: 10, orderId: order.id, productId: product.id})
    await order.destroy()
    await product.destroy()
    await expect(Product.count()).resolves.toBe(0)
  })
})