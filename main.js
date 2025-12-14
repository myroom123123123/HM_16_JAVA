// task 1
class CoffeeModule {
  constructor() {
    if (CoffeeModule.instance) {
        return CoffeeModule.instance;
    }
    this.orders = [];
    CoffeeModule.instance = this;
  }
  
  addOrder(order) {
    this.orders.push(order);
  }

  getOrders() {
    return this.orders;
  }

  clearOrders() {
    this.orders = [];
  }
}

// Приклад використання:
const coffee1 = new CoffeeModule();
coffee1.addOrder('Latte');
coffee1.addOrder('Cappuccino');
console.log(coffee1.getOrders());

const coffee2 = new CoffeeModule();
console.log(coffee2.getOrders());
coffee2.clearOrders();
console.log(coffee1.getOrders());

// Перевірка, що обидві змінні посилаються на одну інстанцію
console.log(coffee1 === coffee2);

// task 2
function logDecorator(fn) {
  return function(...args) {
    console.log(`Calling function: ${fn.name} with arguments: ${JSON.stringify(args)}`);
    const result = fn.apply(this, args);
    console.log(`Function: ${fn.name} returned: ${JSON.stringify(result)}`);
    return result;
  };
}

// Декоруємо метод addOrder
CoffeeModule.prototype.addOrder = logDecorator(CoffeeModule.prototype.addOrder);
// Приклад використання з логуванням:
const coffee3 = new CoffeeModule();
coffee3.addOrder('Espresso');
console.log(coffee3.getOrders());
coffee3.addOrder('Mocha');
console.log(coffee3.getOrders());

// task 3
class OldPrinter {
  printOld(text) {
    console.log(`Old Printer: ${text}`);
  }
}

class PrinterAdapter {
  constructor(oldPrinter) {
    this.oldPrinter = oldPrinter;
  }
    print(text) {
    this.oldPrinter.printOld(text);
  }
}

// Приклад використання адаптера з CoffeeModule
const oldPrinter = new OldPrinter();
const printerAdapter = new PrinterAdapter(oldPrinter);
const coffee4 = new CoffeeModule();
coffee4.addOrder('Flat White');
coffee4.addOrder('Americano');
coffee4.getOrders().forEach(order => {
  printerAdapter.print(order);
});

// Практичний приклад
const coffeeFactory = {
  createCoffee(type, size) {
    return { type, size };
  }
};

const espresso = coffeeFactory.createCoffee('espresso', 'small');
const latte = coffeeFactory.createCoffee('latte', 'large');
const coffeeModule = new CoffeeModule();
coffeeModule.addOrder(espresso);
coffeeModule.addOrder(latte);
console.log(coffeeModule.getOrders());
coffeeModule.getOrders().forEach(order => {
  printerAdapter.print(`Type: ${order.type}, Size: ${order.size}`);
});

//Опціонально
function toppingDecorator(topping) {
  return function(fn) {
    return function(order) {
      order.topping = topping;
      return fn.call(this, order);
    };
  };
}

// Декоруємо метод addOrder для додавання topping
CoffeeModule.prototype.addOrder = toppingDecorator('Whipped Cream')(CoffeeModule.prototype.addOrder);
// Приклад використання з додаванням topping:
const coffee5 = new CoffeeModule();
coffee5.addOrder({ type: 'Mocha', size: 'medium' });
console.log(coffee5.getOrders());
coffee5.addOrder({ type: 'Cappuccino', size: 'large' });
console.log(coffee5.getOrders());
// Вивід замовлень через адаптерний принтер з topping
coffee5.getOrders().forEach(order => {
  printerAdapter.print(`Type: ${order.type}, Size: ${order.size}, Topping: ${order.topping}`);
});