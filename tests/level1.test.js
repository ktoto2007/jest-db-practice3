require('./tests.init')
const {User, Category, Product, Order, OrderItem} = require('../src/models/index')
const { ValidationError, UniqueConstraintError, ForeignKeyConstraintError } = require('sequelize');

describe('level1', () => {
  test('test1', async () => {
    const user = await User.create({name: 'Nikitos', email: 'nikita@yandex.ru'})
    expect(user.id).not.toBeUndefined()
    expect(user.role).toBe('customer')
  })
  test('2', async () => {
    await expect(User.create({name: 'Vika', email: 'not-an-email'})).rejects.toThrow(ValidationError)
  })
  test('3', async () => {
    await User.create({name: 'Nikitos', email: 'nikita@yandex.ru'})
    await expect(User.create({name: 'Nikitos', email: 'nikita@yandex.ru'})).rejects.toThrow(UniqueConstraintError)
  })
  test('4', async () => {
    await Category.create({name: 'Напитки', slug: 'drinks'})
    await expect(Category.create({name: 'Газировка', slug: 'drinks'})).rejects.toThrow(UniqueConstraintError)
    await expect(Category.create({name: 'Напитки', slug: 'drinks2'})).rejects.toThrow(UniqueConstraintError)
  })
  test('5,6', async () => {
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    await expect(Product.create({name: 'Cola', sku: 'CL-324', price: -10, stock: 50, categoryId: category.id})).rejects.toThrow(ValidationError)
    await expect(Product.create({name: 'Pepsi', sku: 'PE-324', price: 10, stock: -50, categoryId: category.id})).rejects.toThrow(ValidationError)
  })
  test('7', async () => {
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const product = await category.createProduct({name: 'Cola', sku: 'CL-324', price: 10, stock: 50})
    const found = await Product.findByPk(product.id)
    expect(category.id).toBe(found.categoryId)
  })
  test('8', async () => {
    await expect(Product.create({name: 'Pepsi', sku: 'PE-324', price: 10, stock: 50, categoryId: 9999})).rejects.toThrow(ForeignKeyConstraintError)
  })
  test('9', async () => {
    const user = await User.create({name: 'Nikitos', email: 'nikita@yandex.ru'})
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const product = await category.createProduct({name: 'Cola', sku: 'CL-324', price: 10, stock: 50})
    const order = await Order.create({totalAmount: 20, userId: user.id})
    await expect(OrderItem.create({quantity: 0, unitPrice: 10, productId: product.id, orderId: order.id})).rejects.toThrow(ValidationError)
  })
  test('10', async () => {
    const user = await User.create({name: 'Nikitos', email: 'nikita@yandex.ru'})
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const order = await Order.create({totalAmount: 20, userId: user.id})
    await expect(OrderItem.create({quantity: 1, unitPrice: 10, productId: 1, orderId: order.id})).rejects.toThrow(ForeignKeyConstraintError)
  })
})