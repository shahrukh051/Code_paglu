/* python_data.js */
(function(){
'use strict';

window.PYTHON_COURSE = {
  id:'python', label:'Python', icon:'🐍', color:'#3776ab',
  description:'From zero to professional Python — data structures, OOP, file I/O, APIs and more.',
  topics:[
    {
      id:'py_intro', icon:'🐍', title:'Introduction to Python',
      meta:'Beginner · ~15 min',
      content:`
<div class="t-section"><h3>What is Python?</h3>
<p>Python is a high-level, interpreted, dynamically typed language created by <strong>Guido van Rossum</strong> in 1991. It is the world's most popular programming language today — used in web dev, AI/ML, data science, automation, scripting, and scientific computing.</p>
<div class="info-box">💡 Python powers Instagram, YouTube, Spotify, Netflix, NASA, and most AI research (PyTorch, TensorFlow).</div>
</div>
<div class="t-section"><h3>Why Python?</h3>
<p>• Clean, readable syntax — code looks like English<br>• Huge standard library — "batteries included"<br>• Massive ecosystem (pip: 400,000+ packages)<br>• Cross-platform — runs on Windows, Mac, Linux<br>• Interpreted — run code instantly without compiling</p>
</div>
<div class="t-section"><h3>Your First Program</h3>
<pre class="code-block">print("Hello, World!")          # Output: Hello, World!

name = "Paglu"
age  = 21
print(f"Hi {name}, you are {age} years old.")
# Output: Hi Paglu, you are 21 years old.</pre>
</div>
<div class="t-section"><h3>Data Types</h3>
<pre class="code-block">x       = 10           # int
pi      = 3.14159      # float
name    = "Alice"      # str
active  = True         # bool
nothing = None         # NoneType
nums    = [1,2,3]      # list
info    = {"a":1}      # dict
pair    = (1,2)        # tuple
unique  = {1,2,3}      # set

print(type(x))         # &lt;class 'int'&gt;
print(type(name))      # &lt;class 'str'&gt;</pre>
</div>
<div class="t-section"><h3>User Input</h3>
<pre class="code-block">name = input("Enter your name: ")          # returns string
age  = int(input("Enter your age: "))      # cast to int
gpa  = float(input("Enter your GPA: "))   # cast to float
print(f"Hello {name}! In 5 years: {age+5}")</pre>
</div>`,
      questions:[
        {q:"Who created Python?",opts:["Dennis Ritchie","Bjarne Stroustrup","Guido van Rossum","Linus Torvalds"],ans:2,hint:"Created in 1991.",code:"# Python by Guido van Rossum, 1991"},
        {q:"How do you print in Python 3?",opts:["console.log()","printf()","System.out.println()","print()"],ans:3,hint:"Built-in function.",code:'print("Hello!")'},
        {q:"Correct variable declaration in Python?",opts:["int x = 5;","var x = 5","x = 5","let x = 5"],ans:2,hint:"No keyword needed — dynamic typing.",code:"x = 5"},
        {q:"What data type is True/False?",opts:["int","boolean","bool","bit"],ans:2,code:"active = True  # bool"},
        {q:"Which function reads user input?",opts:["scanf()","readline()","cin >>","input()"],ans:3,code:"name = input('Enter: ')"},
        {q:"What does f\"Hello {name}\" do?",opts:["Formats floats","File name","Embeds expressions in strings","Fast string"],ans:2,code:'print(f"Hi {name}")'},
        {q:"Type of 3.14 in Python?",opts:["int","double","float","decimal"],ans:2,code:"type(3.14)  # float"},
        {q:"How to convert string to int?",opts:["String.toInt()","(int)x","parseInt(x)","int(x)"],ans:3,code:"age = int('25')"},
        {q:"Python's null equivalent is?",opts:["null","undefined","void","None"],ans:3,code:"x = None"},
        {q:"Python is what type of language?",opts:["Compiled","Assembly","Interpreted","Machine code"],ans:2,code:"# Python is interpreted"},
        {q:"Which is a mutable data type?",opts:["tuple","str","int","list"],ans:3,hint:"Lists can be changed after creation.",code:"lst=[1,2,3]; lst.append(4)"},
        {q:"How do you check the type of a variable?",opts:["typeof(x)","x.type()","gettype(x)","type(x)"],ans:3,code:"type(x)"},
        {q:"What does len([1,2,3,4]) return?",opts:["3","5","0","4"],ans:3,code:"len([1,2,3,4])  # 4"},
        {q:"Which creates an empty dictionary?",opts:["[]","{}","()","set()"],ans:1,hint:"Curly braces for dict.",code:"d = {}  # empty dict"},
        {q:"What is the output of print(2**8)?",opts:["16","64","256","512"],ans:2,hint:"** is exponentiation.",code:"2**8  # 256"}
      ]
    },
    {
      id:'py_control', icon:'🔀', title:'Control Flow',
      meta:'Beginner · ~20 min',
      content:`
<div class="t-section"><h3>If / Elif / Else</h3>
<pre class="code-block">score = 85
if score >= 90:
    print("A")
elif score >= 75:
    print("B")
elif score >= 60:
    print("C")
else:
    print("Fail")

# One-liner ternary
label = "Pass" if score >= 60 else "Fail"</pre>
</div>
<div class="t-section"><h3>For Loops</h3>
<pre class="code-block">fruits = ["apple","banana","cherry"]
for fruit in fruits:
    print(fruit)

for i in range(5):        # 0 1 2 3 4
    print(i)

for i in range(2, 11, 2): # 2 4 6 8 10
    print(i)

# Enumerate gives index + value
for i, val in enumerate(fruits):
    print(f"{i}: {val}")</pre>
</div>
<div class="t-section"><h3>While Loop</h3>
<pre class="code-block">count = 0
while count < 5:
    print(count)
    count += 1

# Break and Continue
for i in range(10):
    if i == 3: continue   # skip 3
    if i == 7: break      # stop at 7
    print(i)

# For-else (runs if loop completes without break)
for n in range(2, 10):
    for x in range(2, n):
        if n % x == 0: break
    else:
        print(f"{n} is prime")</pre>
</div>
<div class="t-section"><h3>Match-Case (Python 3.10+)</h3>
<pre class="code-block">command = "quit"
match command:
    case "quit":
        print("Quitting...")
    case "go" | "move":
        print("Moving!")
    case _:
        print("Unknown command")</pre>
</div>`,
      questions:[
        {q:"Python uses ___ for code blocks.",opts:["{}","begin/end","()","Indentation"],ans:3,code:"if True:\n    print('block')"},
        {q:"range(5) produces:",opts:["1 to 5","0 to 5","1 to 4","0 to 4 (0,1,2,3,4)"],ans:3,code:"list(range(5))  # [0,1,2,3,4]"},
        {q:"'continue' in a loop does:",opts:["Exits loop","Skips current iteration","Restarts program","Pauses"],ans:1,code:"for i in range(5):\n    if i==2: continue"},
        {q:"Correct Python if syntax:",opts:["if (x>0) {}","if x>0 then","if x>0:","if x>0;"],ans:2,code:"if x > 0:\n    print('positive')"},
        {q:"Output of: print(10 // 3)?",opts:["3.33","3","4","error"],ans:1,hint:"// is floor division.",code:"10 // 3  # 3"},
        {q:"'elif' means:",opts:["else","switch","else if","elseif"],ans:2,code:"elif condition:"},
        {q:"Ternary expression in Python:",opts:["if(x) ? a : b","x if cond else y","cond && result","(cond) result"],ans:1,code:"val = 'yes' if x>0 else 'no'"},
        {q:"range(2,10,3) produces:",opts:["[2,5,8]","[2,4,6,8]","[2,3,4,5,6]","[2,10]"],ans:0,code:"list(range(2,10,3)) # [2,5,8]"},
        {q:"What exits a loop immediately?",opts:["stop","exit","return","break"],ans:3,code:"while True:\n    break"},
        {q:"enumerate(list) gives:",opts:["Only indices","Only values","Index and value pairs","Dict"],ans:2,code:"for i,v in enumerate(lst):"},
        {q:"for-else: the else block runs when:",opts:["Always","loop raised error","break was hit","Loop completed without break"],ans:3,code:"for x in lst:\n    ...\nelse:\n    print('done')"},
        {q:"Output of: print(7 % 3)?",opts:["2","3","1","4"],ans:2,hint:"% is modulus (remainder).",code:"7 % 3  # 1"},
        {q:"'pass' statement does:",opts:["Exits function","Skips iteration","Raises error","Nothing — placeholder"],ans:3,code:"if x: pass  # placeholder"},
        {q:"How to iterate over dict keys?",opts:["for x in d.items()","for x in d.values()","for x in d:","for x in d.pairs()"],ans:2,code:"for key in my_dict:"},
        {q:"while True loop is:",opts:["Always an error","For fixed count","Infinite loop (needs break)","Runs once"],ans:2,code:"while True:\n    if done: break"}
      ]
    },
    {
      id:'py_functions', icon:'⚙️', title:'Functions & Modules',
      meta:'Beginner · ~25 min',
      content:`
<div class="t-section"><h3>Defining Functions</h3>
<pre class="code-block">def greet(name):
    return f"Hello, {name}!"

def power(base, exp=2):     # default parameter
    return base ** exp

print(power(3))       # 9
print(power(3, 3))    # 27</pre>
</div>
<div class="t-section"><h3>*args and **kwargs</h3>
<pre class="code-block">def add(*nums):               # any number of args
    return sum(nums)
print(add(1,2,3,4,5))        # 15

def describe(**info):          # keyword args as dict
    for k,v in info.items():
        print(f"{k}: {v}")
describe(name="Alice", city="Delhi")</pre>
</div>
<div class="t-section"><h3>Lambda & Higher-Order Functions</h3>
<pre class="code-block">square = lambda x: x * x
add    = lambda a, b: a + b

nums    = [1,2,3,4,5,6]
evens   = list(filter(lambda x: x%2==0, nums))  # [2,4,6]
doubled = list(map(lambda x: x*2, nums))         # [2,4,6,8,10,12]
total   = __import__('functools').reduce(lambda a,b: a+b, nums)  # 21

# Sorted with key
words = ["banana","apple","cherry"]
words.sort(key=lambda x: len(x))   # sort by length</pre>
</div>
<div class="t-section"><h3>Modules & Imports</h3>
<pre class="code-block">import math
print(math.sqrt(16))     # 4.0
print(math.pi)           # 3.14159...

from random import randint, choice
print(randint(1, 100))   # random int 1-100
print(choice(['a','b','c']))

import os
print(os.getcwd())       # current directory

# Creating your own module: save as mymodule.py
# def hello(): return "Hi from mymodule!"
# import mymodule; mymodule.hello()</pre>
</div>`,
      questions:[
        {q:"Python functions use keyword:",opts:["function","fn","func","def"],ans:3,code:"def my_func():\n    pass"},
        {q:"** in Python does:",opts:["Multiply","Unpack dict","Exponentiation","Comment"],ans:2,code:"2 ** 10  # 1024"},
        {q:"A lambda is:",opts:["A class","A loop","A module","An anonymous function"],ans:3,code:"f = lambda x: x * 2"},
        {q:"*args allows:",opts:["Keyword args","Fixed args","No args","Variable positional args"],ans:3,code:"def f(*args): print(args)"},
        {q:"'return' does:",opts:["Prints value","Exits program","Sends value back to caller","Loops back"],ans:2,code:"def add(a,b): return a+b"},
        {q:"Default parameter syntax:",opts:["def f(x=10)","def f(x:10)","def f(x default 10)","def f(x=>10)"],ans:0,code:"def greet(name='World'):"},
        {q:"filter(func, list) returns:",opts:["Elements where func returns True","All elements","Empty list","An int"],ans:0,code:"list(filter(lambda x:x>2,[1,2,3,4]))"},
        {q:"(lambda x,y: x+y)(3,4) returns:",opts:["34","Error","None","7"],ans:3,code:"(lambda x,y: x+y)(3,4)  # 7"},
        {q:"**kwargs collects:",opts:["Positional args","Keyword args as dict","All args","No args"],ans:1,code:"def f(**kw): print(kw)"},
        {q:"No return statement returns:",opts:["0","False","''","None"],ans:3,code:"def f(): pass\nprint(f())  # None"},
        {q:"import math.sqrt is:",opts:["Valid","from math import sqrt — correct way","Same as import","Optional"],ans:1,code:"from math import sqrt"},
        {q:"map(func, list) does:",opts:["Filters list","Applies func to every element","Sorts list","Counts elements"],ans:1,code:"list(map(lambda x:x*2,[1,2,3]))"},
        {q:"Which module handles random numbers?",opts:["math","os","random","sys"],ans:2,code:"from random import randint"},
        {q:"Function that calls itself is:",opts:["Lambda","Generator","Decorator","Recursive function"],ans:3,code:"def fib(n):\n    if n<=1: return n\n    return fib(n-1)+fib(n-2)"},
        {q:"'from math import *' does:",opts:["Imports math as *","Imports only sqrt","Imports all names from math","Imports nothing"],ans:2,code:"from math import *  # imports all"}
      ]
    },
    {
      id:'py_lists', icon:'📋', title:'Lists, Tuples & Sets',
      meta:'Beginner · ~25 min',
      content:`
<div class="t-section"><h3>Lists — The Workhorse</h3>
<pre class="code-block">nums = [3, 1, 4, 1, 5, 9, 2, 6]

nums.append(7)          # add to end
nums.insert(0, 100)     # insert at index 0
nums.remove(1)          # remove first occurrence of 1
popped = nums.pop()     # remove & return last
nums.sort()             # sort in place
nums.reverse()          # reverse in place
copy = nums[:]          # shallow copy
sub  = nums[1:4]        # slicing [start:stop:step]
nums.extend([10,11])    # add multiple items</pre>
</div>
<div class="t-section"><h3>List Comprehensions</h3>
<pre class="code-block">squares = [x**2 for x in range(10)]
# [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

evens   = [x for x in range(20) if x%2==0]
# [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]

matrix  = [[i*j for j in range(1,4)] for i in range(1,4)]
# [[1,2,3],[2,4,6],[3,6,9]]</pre>
</div>
<div class="t-section"><h3>Tuples — Immutable Lists</h3>
<pre class="code-block">point = (3, 4)           # immutable — can't change
x, y  = point            # tuple unpacking
print(x, y)              # 3  4

# Named tuple
from collections import namedtuple
Person = namedtuple('Person', ['name','age'])
p = Person("Alice", 25)
print(p.name, p.age)     # Alice 25</pre>
</div>
<div class="t-section"><h3>Sets — Unique Elements</h3>
<pre class="code-block">a = {1, 2, 3, 4, 5}
b = {3, 4, 5, 6, 7}

print(a | b)    # union:        {1,2,3,4,5,6,7}
print(a & b)    # intersection: {3,4,5}
print(a - b)    # difference:   {1,2}
print(a ^ b)    # symmetric diff: {1,2,6,7}

unique = list(set([1,1,2,2,3,3]))  # remove duplicates</pre>
</div>`,
      questions:[
        {q:"list.append(x) does:",opts:["Adds x at index 0","Removes x","Returns new list","Adds x to end"],ans:3,code:"lst.append(10)"},
        {q:"lst[1:4] returns:",opts:["Indices 1,2,3,4","Indices 1,2,3","From index 1 to end","Last 4 elements"],ans:1,code:"[1,2,3,4,5][1:4]  # [2,3,4]"},
        {q:"Tuples are:",opts:["Mutable","Always sorted","Immutable","Same as list"],ans:2,code:"t = (1,2,3)  # can't modify"},
        {q:"Set stores:",opts:["Ordered duplicates","Key-value pairs","Unique unordered elements","Indexed elements"],ans:2,code:"s = {1,2,2,3}  # {1,2,3}"},
        {q:"[x**2 for x in range(5)] produces:",opts:["[1,4,9,16,25]","[0,1,4,9,16]","[0,1,2,3,4]","[1,2,3,4,5]"],ans:1,code:"[x**2 for x in range(5)]"},
        {q:"list.pop() does:",opts:["Removes first element","Clears list","Removes and returns last element","Returns last without removing"],ans:2,code:"lst = [1,2,3]\nlst.pop()  # returns 3"},
        {q:"a & b for sets is:",opts:["Union","Difference","Symmetric diff","Intersection"],ans:3,code:"a&b  # common elements"},
        {q:"How to copy a list safely?",opts:["b = a","b = a.copy() or b = a[:]","b = list(a.ref)","b = a.clone()"],ans:1,code:"copy = original[:]"},
        {q:"Tuple unpacking: x,y = (3,4) makes:",opts:["x=3,y=4","x=(3,4),y error","x=4,y=3","Error"],ans:0,code:"x, y = (3, 4)"},
        {q:"len({1,2,2,3,3,3}) returns:",opts:["6","3","1","Error"],ans:1,hint:"Sets remove duplicates.",code:"len({1,2,2,3})  # 3"}
      ]
    },
    {
      id:'py_dicts', icon:'📖', title:'Dictionaries & JSON',
      meta:'Intermediate · ~20 min',
      content:`
<div class="t-section"><h3>Dictionaries</h3>
<pre class="code-block">person = {"name":"Alice","age":25,"city":"Delhi"}

# Access
print(person["name"])          # Alice
print(person.get("email","N/A"))  # N/A (safe, no KeyError)

# Modify
person["age"]    = 26
person["email"]  = "alice@example.com"

# Delete
del person["city"]
removed = person.pop("email")

# Iterate
for key, val in person.items():
    print(f"{key}: {val}")</pre>
</div>
<div class="t-section"><h3>Dict Comprehensions & Methods</h3>
<pre class="code-block">squares = {x: x**2 for x in range(1,6)}
# {1:1, 2:4, 3:9, 4:16, 5:25}

# Useful methods
person.keys()         # dict_keys(['name','age'])
person.values()       # dict_values(['Alice',26])
person.items()        # dict_items([('name','Alice'),...])
person.update({"age":27, "new_key":"value"})
merged = {**person, **{"extra":1}}  # merge dicts</pre>
</div>
<div class="t-section"><h3>JSON — Python's Best Friend</h3>
<pre class="code-block">import json

data = {"name":"Alice","scores":[95,87,92],"active":True}

# Python dict → JSON string
json_str = json.dumps(data, indent=2)
print(json_str)

# JSON string → Python dict
parsed = json.loads(json_str)
print(parsed["name"])  # Alice

# Read/write JSON files
with open("data.json","w") as f:
    json.dump(data, f, indent=2)

with open("data.json") as f:
    loaded = json.load(f)</pre>
</div>`,
      questions:[
        {q:"Access a dict key safely without KeyError:",opts:["d[key]","d.fetch(key)","d.safe(key)","d.get(key)"],ans:3,code:"d.get('key', default)"},
        {q:"dict.items() returns:",opts:["Keys only","Values only","Key-value pairs","Nothing"],ans:2,code:"for k,v in d.items():"},
        {q:"How to merge two dicts?",opts:["{**d1,**d2}","d1+d2","d1.merge(d2)","d1.combine(d2)"],ans:0,code:"merged = {**d1, **d2}"},
        {q:"json.dumps() converts:",opts:["JSON→dict","File→JSON","dict→JSON string","JSON string→file"],ans:2,code:"json.dumps({'a':1})"},
        {q:"del d['key'] does:",opts:["Sets key to None","Hides key","Raises error always","Removes key from dict"],ans:3,code:"del person['city']"},
        {q:"dict.update() does:",opts:["Replaces entire dict","Merges another dict in","Returns new dict","Sorts dict"],ans:1,code:"d.update({'k':'v'})"},
        {q:"{x:x**2 for x in range(3)} produces:",opts:["{0:0,1:1,2:4}","{1:1,2:4,3:9}","[0,1,4]","Error"],ans:0,code:"{x:x**2 for x in range(3)}"},
        {q:"json.loads() converts:",opts:["dict→string","file→JSON","JSON string→Python object","Nothing"],ans:2,code:"parsed = json.loads(json_str)"},
        {q:"What does d.pop('key') do?",opts:["Adds key","Returns value and removes key","Just removes key","Returns all values"],ans:1,code:"val = d.pop('key')"},
        {q:"Dicts in Python 3.7+ are:",opts:["Unordered","Sorted alphabetically","Ordered by insertion","Random"],ans:2,hint:"Python 3.7 guaranteed insertion order.",code:"# Dict order preserved since Python 3.7"}
      ]
    },
    {
      id:'py_oop', icon:'🏛️', title:'Object-Oriented Python',
      meta:'Intermediate · ~35 min',
      content:`
<div class="t-section"><h3>Classes and Objects</h3>
<pre class="code-block">class BankAccount:
    interest_rate = 0.05    # class attribute (shared)

    def __init__(self, owner, balance=0):
        self.owner   = owner      # instance attribute
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        return self

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("Insufficient funds")
        self.balance -= amount

    def __str__(self):
        return f"{self.owner}: ₹{self.balance}"

acc = BankAccount("Alice", 1000)
acc.deposit(500)
print(acc)  # Alice: ₹1500</pre>
</div>
<div class="t-section"><h3>Inheritance & Polymorphism</h3>
<pre class="code-block">class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return f"{self.name}: Woof!"

class Cat(Animal):
    def speak(self):
        return f"{self.name}: Meow!"

animals = [Dog("Rex"), Cat("Whiskers"), Dog("Max")]
for a in animals:
    print(a.speak())    # polymorphism</pre>
</div>
<div class="t-section"><h3>Special (Dunder) Methods</h3>
<pre class="code-block">class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, other):
        return Vector(self.x+other.x, self.y+other.y)

    def __str__(self):
        return f"({self.x}, {self.y})"

    def __len__(self):
        return int((self.x**2 + self.y**2)**0.5)

v1 = Vector(1,2); v2 = Vector(3,4)
print(v1+v2)    # (4, 6)
print(len(v2))  # 5</pre>
</div>
<div class="t-section"><h3>@property, @classmethod, @staticmethod</h3>
<pre class="code-block">class Circle:
    def __init__(self, radius):
        self._radius = radius

    @property
    def radius(self):           # getter
        return self._radius

    @radius.setter
    def radius(self, value):    # setter
        if value < 0: raise ValueError("Negative radius")
        self._radius = value

    @property
    def area(self):
        return 3.14159 * self._radius ** 2

    @classmethod
    def from_diameter(cls, d):  # alternative constructor
        return cls(d / 2)

    @staticmethod
    def is_valid_radius(r):
        return r >= 0</pre>
</div>`,
      questions:[
        {q:"__init__ is called when:",opts:["Class defined","Object printed","Object deleted","Object created"],ans:3,code:"def __init__(self):\n    ..."},
        {q:"'self' refers to:",opts:["The class","Another object","The current instance","A static variable"],ans:2,code:"self.name = 'Alice'"},
        {q:"Inheritance syntax in Python:",opts:["class Dog inherits Animal","class Dog -> Animal","class Dog(Animal):","class Dog extends Animal"],ans:2,code:"class Dog(Animal):"},
        {q:"Polymorphism means:",opts:["One class one method","No inheritance","Different classes, same method name, different behavior","Multiple inheritance only"],ans:2,code:"for a in animals: a.speak()"},
        {q:"@property creates a:",opts:["Static method","Class method","Computed read-only attribute","Regular method"],ans:2,code:"@property\ndef area(self): ..."},
        {q:"__str__ is called when:",opts:["Object created","Object compared","str(obj) or print(obj) used","Object deleted"],ans:2,code:"def __str__(self): return ..."},
        {q:"@classmethod receives ___ as first argument:",opts:["self","this","instance","cls"],ans:3,code:"@classmethod\ndef create(cls): ..."},
        {q:"@staticmethod:",opts:["Receives self","Receives cls","Receives neither self nor cls","Is always private"],ans:2,code:"@staticmethod\ndef helper(): ..."},
        {q:"super() is used to:",opts:["Delete parent","Create another class","Skip the class","Call parent class method"],ans:3,code:"super().__init__(name)"},
        {q:"Class attribute is:",opts:["Unique per instance","Shared across all instances","Private by default","Deleted when object deleted"],ans:1,code:"class C:\n    count = 0  # class attribute"}
      ]
    },
    {
      id:'py_files', icon:'📁', title:'File Handling & Exceptions',
      meta:'Intermediate · ~20 min',
      content:`
<div class="t-section"><h3>Reading & Writing Files</h3>
<pre class="code-block"># Write to file
with open("notes.txt", "w") as f:
    f.write("Hello World\n")
    f.write("Second line\n")

# Read entire file
with open("notes.txt", "r") as f:
    content = f.read()

# Read line by line
with open("notes.txt") as f:
    for line in f:
        print(line.strip())

# Append to file
with open("notes.txt", "a") as f:
    f.write("Appended line\n")

# Read all lines into list
with open("notes.txt") as f:
    lines = f.readlines()</pre>
</div>
<div class="t-section"><h3>Exception Handling</h3>
<pre class="code-block">try:
    x = int(input("Enter number: "))
    result = 100 / x
    print(result)
except ValueError:
    print("That's not a number!")
except ZeroDivisionError:
    print("Can't divide by zero!")
except Exception as e:
    print(f"Unexpected error: {e}")
else:
    print("No errors!")       # runs if no exception
finally:
    print("Always runs")      # always executes

# Raising exceptions
def validate_age(age):
    if age < 0:
        raise ValueError(f"Invalid age: {age}")
    return age</pre>
</div>`,
      questions:[
        {q:"'with open(file) as f:' is preferred because:",opts:["Faster","Auto-closes file","Opens multiple files","Required by Python 3"],ans:1,code:"with open('f.txt') as f: ..."},
        {q:"Mode 'a' in open() means:",opts:["Append","All","Array","Async"],ans:0,code:"open('file','a')  # append mode"},
        {q:"finally block runs:",opts:["Only on error","Only on success","Only if exception caught","Always"],ans:3,code:"try: ...\nfinally: print('always')"},
        {q:"f.readlines() returns:",opts:["One string","Generator","List of lines","None"],ans:2,code:"lines = f.readlines()"},
        {q:"Which exception for wrong type conversion?",opts:["TypeError","ValueError","KeyError","IndexError"],ans:1,code:"int('abc')  # ValueError"},
        {q:"raise keyword is used to:",opts:["Catch exception","Ignore exception","Manually trigger an exception","Log error"],ans:2,code:"raise ValueError('msg')"},
        {q:"Mode 'w' in open():",opts:["Append","Read only","Creates/overwrites file","Creates only if not exists"],ans:2,code:"open('f.txt','w')  # write"},
        {q:"else in try-except runs when:",opts:["Exception occurs","Finally runs","No exception occurs","Always"],ans:2,code:"try: ...\nexcept: ...\nelse: # no error"},
        {q:"'except Exception as e' catches:",opts:["Only TypeError","Only one type","All exceptions","Nothing"],ans:2,code:"except Exception as e: print(e)"},
        {q:"f.read() returns:",opts:["List of lines","First line only","Entire file as string","Number of bytes"],ans:2,code:"content = f.read()  # full file"}
      ]
    },
    {
      id:'py_advanced', icon:'🚀', title:'Advanced Python',
      meta:'Advanced · ~40 min',
      content:`
<div class="t-section"><h3>Decorators</h3>
<pre class="code-block">import time

def timer(func):
    def wrapper(*args, **kwargs):
        start  = time.time()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.time()-start:.4f}s")
        return result
    return wrapper

@timer
def slow_task():
    time.sleep(0.1)
    return "done"

slow_task()  # slow_task took 0.1002s</pre>
</div>
<div class="t-section"><h3>Generators</h3>
<pre class="code-block">def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

gen = fibonacci()
for _ in range(10):
    print(next(gen), end=" ")   # 0 1 1 2 3 5 8 13 21 34

# Generator expression (memory efficient)
squares = (x**2 for x in range(1000000))  # no memory used yet</pre>
</div>
<div class="t-section"><h3>Context Managers</h3>
<pre class="code-block">from contextlib import contextmanager

@contextmanager
def timer_ctx(name):
    import time
    start = time.time()
    try:
        yield
    finally:
        print(f"{name}: {time.time()-start:.4f}s")

with timer_ctx("my block"):
    result = sum(range(1000000))</pre>
</div>
<div class="t-section"><h3>Type Hints (Python 3.5+)</h3>
<pre class="code-block">from typing import List, Dict, Optional, Tuple

def greet(name: str, times: int = 1) -> str:
    return (name + " ") * times

def process(data: List[int]) -> Dict[str, float]:
    return {"mean": sum(data)/len(data), "max": max(data)}

def find_user(user_id: int) -> Optional[str]:
    users = {1: "Alice", 2: "Bob"}
    return users.get(user_id)   # returns str or None</pre>
</div>`,
      questions:[
        {q:"A decorator wraps a function to:",opts:["Delete it","Rename it","Add behaviour without modifying it","Make it static"],ans:2,code:"@my_decorator\ndef func(): ..."},
        {q:"'yield' makes a function a:",opts:["Class","Decorator","Lambda","Generator"],ans:3,code:"def gen():\n    yield 1"},
        {q:"Generator vs list: generators are:",opts:["Faster always","Memory-efficient (lazy evaluation)","Always bigger","Same as list"],ans:1,code:"gen = (x**2 for x in range(1M))  # lazy"},
        {q:"next(gen) does:",opts:["Resets generator","Gets all values","Gets next yielded value","Skips one"],ans:2,code:"val = next(my_gen)"},
        {q:"Type hints in Python are:",opts:["Mandatory","Enforced at runtime","Optional documentation hints","Break the code if wrong"],ans:2,code:"def f(x: int) -> str: ..."},
        {q:"functools.reduce(f, list) does:",opts:["Filters list","Maps list","Cumulatively applies f","Sorts list"],ans:2,code:"reduce(lambda a,b:a+b,[1,2,3])  # 6"},
        {q:"@property makes attribute:",opts:["Private","Accessible like attribute but computed","Static","Class-level"],ans:1,code:"@property\ndef area(self): return self.r**2"},
        {q:"__slots__ in a class is used to:",opts:["Add more slots for methods","Restrict attributes, save memory","Enable multiple inheritance","Create singleton"],ans:1,code:"class C:\n    __slots__ = ['x','y']"},
        {q:"walrus operator := does:",opts:["Division","Assign and return value in expression","Comparison","String multiplication"],ans:1,code:"if (n := len(a)) > 10: print(n)"},
        {q:"async/await is used for:",opts:["Multi-threading","Synchronous code","Asynchronous / concurrent I/O","Faster loops"],ans:2,code:"async def fetch():\n    await asyncio.sleep(1)"}
      ]
    }
  ]
};

if (!window.ALL_COURSES) window.ALL_COURSES = [];
window.ALL_COURSES.push(window.PYTHON_COURSE);
})();
