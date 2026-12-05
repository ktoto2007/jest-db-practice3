require('./tests.init')
const {User, Category, Product, Order, OrderItem} = require('../src/models/index')

describe('level4', () => {
  test('21', async () => {
    const user = await User.create({name: 'Nikitos', email: 'nikita@yandex.ru'})
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const product = await category.createProduct({name: 'Cola', sku: 'CL-324', price: 10, stock: 50})
    const order = await Order.create({totalAmount: 20, userId: user.id})
    await OrderItem.create({quantity: 2, unitPrice: 10, productId: product.id, orderId: order.id})
    const orders = await Order.findAll({
      where: {id: order.id},
      include: [{
        model: OrderItem,
        as: 'items',
        include: [{
          model: Product,
          as: 'product'
        }]
      }]
    })
    expect(orders[0].items[0].product.name).toBe('Cola')
    expect(orders[0].items[0].quantity).toBe(2)
  })

  test('22', async () => {
    const user = await User.create({name: 'Nikitos', email: 'nikita@yandex.ru'})
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const product = await category.createProduct({name: 'Cola', sku: 'CL-324', price: 10, stock: 50})
    const order1 = await Order.create({totalAmount: 20, userId: user.id})
    const order2 = await Order.create({totalAmount: 30, userId: user.id})
    await OrderItem.create({quantity: 2, unitPrice: 10, productId: product.id, orderId: order1.id})
    await OrderItem.create({quantity: 3, unitPrice: 10, productId: product.id, orderId: order2.id})
    const found = await User.findByPk(user.id, {
      include: [{
        model: Order,
        as: 'orders',
        include: [{
          model: OrderItem,
          as: 'items'
        }]
      }]
    })
    expect(found.orders.length).toBe(2)
    expect(found.orders[0].items.length).toBe(1)
  })

  test('23', async () => {
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    const category2 = await Category.create({name: 'Еда', slug: 'food'})
    await category.createProduct({name: 'Cola', sku: 'CL-324', price: 10, stock: 50})
    await category2.createProduct({name: 'Pizza', sku: 'PZ-324', price: 20, stock: 10})
    const products = await Product.findAll({
      include: [{
        model: Category,
        as: 'category',
        where: {slug: 'drinks'}
      }]
    })
    expect(products.length).toBe(1)
    expect(products[0].category.slug).toBe('drinks')
  })

  test('24', async () => {
    const category = await Category.create({name: 'Напитки', slug: 'drinks'})
    await category.createProduct({name: 'Cola', sku: 'CL-324', price: 10, stock: 50, active: true})
    await category.createProduct({name: 'Pepsi', sku: 'PE-324', price: 10, stock: 50, active: false})
    const products = await Product.findAll({
      where: {active: false}
    })
    expect(products.length).toBe(1)
    expect(products[0].active).toBe(false)
  })
})
