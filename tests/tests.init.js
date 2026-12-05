const {sequelize, User, Category, Order, OrderItem, Product} = require('../src/models/index')

beforeAll(async () => {
    await sequelize.sync({force:true});
});

afterEach(async () => {
    await User.destroy({where:{}, truncate: true});
    await Product.destroy({where:{}, truncate: true});
    await Category.destroy({where:{}, truncate: true});
    await Order.destroy({where:{}, truncate: true});
    await OrderItem.destroy({where:{}, truncate: true});
});

afterAll(async ()=>{
    await sequelize.close();
});