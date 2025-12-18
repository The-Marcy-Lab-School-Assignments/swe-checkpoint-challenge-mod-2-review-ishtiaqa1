# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. This is a **composition** because a house would have many room classes.
2. This is **inheritance** because a bicycle is a vehicle.
3. **Composition** because a school has many teachers.
4. **Inheritance** because a penguin is a type of bird.
5. `Order` and `OrderItem` have a **composition** relationship because an order can have many order items.
6. This would be **inheritance** because a checking account is a type of a bank account.

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) Making a property private would be a implementation of **data hiding**, this allows our users to be unable to view or use or change properties in an unpredictable way. A good way to think is how would this affect the program or how could it be exploited if a malicious user tried to change this property.

b) Making `books` and `checkedOut` private makes sense because otherwise users can manipulate it and show a book that doesn't exist or manipulate book availability for example. There many other things that can go wrong, and making those properties private is a good way to prevent all the predictable and unpredictable behaviors. 

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: 'deposit', amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: 'withdrawal', amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000;  // Uh oh! Anyone can modify the balance directly
account.transactions = [];   // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:
   - Private properties where appropriate
   - Getter methods to access private data
   - Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) All three properties should be made private. `Balance` is the most important **property** to protect. If it is public, anyone can change the `balance` to any value The `transactions` is important for records and should be **immutable** from outside the **class**. If its public, it can be erased, modified, or corrupted, destroying the record of all account activity. The `ownerName` might be less important than the others, but the owner name should also be private to prevent changes to account ownership.

b) Your rewritten class...

```js
class BankAccount {
  #ownerName;
  #balance;
  #transactions;

  constructor(ownerName, initialBalance) {
    this.#ownerName = ownerName;
    this.#balance = initialBalance;
    this.#transactions = [];
  }

  deposit(amount) {
    this.#balance += amount;
    this.#transactions.push({ type: 'deposit', amount});
  }

  withdraw(amount) {
    if (amount > this.#balance) {
      return `Insufficient Funds`;
    }
    this.#balance -= amount;
    this.#transactions.push({ type: 'withdrawal', amount});
  }

  get Balance() {
    return this.#balance;
  }

  get OwnerName() {
    return this.#ownerName;
  }

  get Transactions() {
    return [...this.#transactions];
  }
}
```

c) The `withdraw` method does not check if there is enough money to withdraw. This would allow people to withdraw as much as they wanted and give them negative balances. So I added a **guard clause** to check if the withdrawal would give us a negative balance which would return a error of true, otherwise the withdrawal would go through.
