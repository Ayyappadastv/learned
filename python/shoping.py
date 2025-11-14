item = input("what you want to Buy:")
price = float(input("what is the price for it:"))
quantity = int(input("how much do you want:"))

total = price*quantity

print(f"The {item} price is ${price} you need {quantity} then the total is {total}")