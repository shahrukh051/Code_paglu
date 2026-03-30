/* cpp_data.js */
(function(){
'use strict';
window.CPP_COURSE = {
  id:'cpp', label:'C++', icon:'🔷', color:'#00599c',
  description:'Modern C++ — OOP, STL, templates, memory and concurrency.',
  topics:[
    {
      id:'cpp_intro', icon:'🔷', title:'Introduction to C++',
      meta:'Beginner · ~20 min',
      content:`
<div class="t-section"><h3>What is C++?</h3>
<p>C++ was created by <strong>Bjarne Stroustrup</strong> in 1985 as an extension of C. It adds object-oriented programming, the Standard Template Library (STL), and modern features while keeping C's performance.</p>
<div class="info-box">💡 C++ is used for game engines (Unreal), browsers (Chrome), databases, trading systems, and embedded software.</div>
</div>
<div class="t-section"><h3>Hello World</h3>
<pre class="code-block">#include &lt;iostream&gt;
using namespace std;

int main() {
    cout &lt;&lt; "Hello, World!" &lt;&lt; endl;
    
    int x;
    cout &lt;&lt; "Enter a number: ";
    cin  &gt;&gt; x;
    cout &lt;&lt; "You entered: " &lt;&lt; x &lt;&lt; "\n";
    
    return 0;
}</pre>
</div>
<div class="t-section"><h3>auto, references, const</h3>
<pre class="code-block">auto x     = 42;        // compiler deduces int
auto pi    = 3.14;      // double
auto name  = string("Alice");

int  val   = 10;
int &ref   = val;       // reference — alias for val
ref        = 99;
cout &lt;&lt; val;            // 99

const int MAX = 100;    // cannot change</pre>
</div>`,
      questions:[
        {q:"C++ was created by:",opts:["Dennis Ritchie","James Gosling","Guido van Rossum","Bjarne Stroustrup"],ans:3,code:"// C++ by Bjarne Stroustrup, 1985"},
        {q:"Output stream in C++ uses:",opts:["printf","puts","fprintf","cout <<"],ans:3,code:"cout << \"Hello\" << endl;"},
        {q:"Input stream in C++ uses:",opts:["scanf","readline","gets","cin >>"],ans:3,code:"cin >> x;"},
        {q:"'auto' keyword in C++ does:",opts:["Creates pointer","Dynamic allocation","Deduces type automatically","Creates global"],ans:2,code:"auto x = 42;  // int"},
        {q:"int &ref = val creates:",opts:["Copy of val","Pointer to val","Reference (alias) to val","New variable"],ans:2,code:"int &ref = val;  // alias"},
        {q:"endl vs \\n difference:",opts:["No difference","endl also flushes buffer","\\n is faster","endl is for errors"],ans:1,code:"cout << endl;  // newline + flush"},
        {q:"namespace std allows:",opts:["Using C functions","Access to all libraries","Writing cout instead of std::cout","Creating classes"],ans:2,code:"using namespace std;"},
        {q:"const variable means:",opts:["Always 0","Cannot be modified","Only in functions","Static"],ans:1,code:"const int MAX = 100;"},
        {q:"C++ is a ___ language.",opts:["Interpreted only","Functional only","Pure OOP","Multi-paradigm (procedural + OOP + functional)"],ans:3,code:"// C++ supports many paradigms"},
        {q:"#include <iostream> provides:",opts:["Math functions","File I/O","cin and cout","String functions"],ans:2,code:"#include <iostream>  // cin, cout"}
      ]
    },
    {
      id:'cpp_oop', icon:'🏛️', title:'OOP in C++',
      meta:'Intermediate · ~35 min',
      content:`
<div class="t-section"><h3>Classes & Constructors</h3>
<pre class="code-block">class BankAccount {
private:
    string owner;
    double balance;

public:
    // Constructor
    BankAccount(string o, double b = 0) : owner(o), balance(b) {}

    // Copy constructor
    BankAccount(const BankAccount &other) : owner(other.owner), balance(other.balance) {}

    void deposit(double amt)  { balance += amt; }
    bool withdraw(double amt) {
        if (amt > balance) return false;
        balance -= amt; return true;
    }

    string getOwner() const { return owner; }
    double getBalance() const { return balance; }

    // Operator overload
    friend ostream &operator&lt;&lt;(ostream &os, const BankAccount &a) {
        return os &lt;&lt; a.owner &lt;&lt; ": $" &lt;&lt; a.balance;
    }
};</pre>
</div>
<div class="t-section"><h3>Inheritance & Virtual Functions</h3>
<pre class="code-block">class Shape {
public:
    virtual double area() const = 0;   // pure virtual
    virtual void   print() const { cout &lt;&lt; "Area: " &lt;&lt; area() &lt;&lt; "\n"; }
    virtual ~Shape() {}               // virtual destructor!
};

class Circle : public Shape {
    double r;
public:
    Circle(double r) : r(r) {}
    double area() const override { return 3.14159 * r * r; }
};

class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double w, double h) : w(w), h(h) {}
    double area() const override { return w * h; }
};

// Polymorphism via pointers
vector&lt;Shape*&gt; shapes = {new Circle(5), new Rectangle(4,6)};
for (auto s : shapes) s->print();</pre>
</div>`,
      questions:[
        {q:"Access specifier that hides from outside:",opts:["public","protected","private","internal"],ans:2,code:"private:\n    int secret;"},
        {q:"pure virtual function uses:",opts:["virtual f(){}","f() = delete","f() = 0","abstract f()"],ans:2,code:"virtual double area() const = 0;"},
        {q:"'override' keyword ensures:",opts:["Creates new method","Deletes method","Hides parent method","Method overrides parent virtual"],ans:3,code:"double area() const override { }"},
        {q:"Virtual destructor is needed for:",opts:["All classes","Only abstract classes","Proper cleanup when deleting via base pointer","Performance"],ans:2,code:"virtual ~Shape() {}"},
        {q:"Operator overloading allows:",opts:["Only arithmetic ops","Custom behavior for +,-,<<, etc. on objects","Inheriting operators","None"],ans:1,code:"operator+(...)  { ... }"},
        {q:"Abstract class (with pure virtual) cannot be:",opts:["Inherited","Instantiated directly","Used as pointer type","Used in vector"],ans:1,code:"Shape s;  // ERROR: abstract"},
        {q:"Initializer list in constructor is:",opts:["Optional, same as assignment","Required for const members","Slower","C++ only syntax for decorating"],ans:0,hint:"Required for const/reference members, generally more efficient.",code:"MyClass(int x): val(x) {}"},
        {q:"friend function has access to:",opts:["Only public members","Only static members","Private and protected members","Nothing special"],ans:2,code:"friend void f(MyClass &c);"},
        {q:"Multiple inheritance in C++:",opts:["Not supported","Supported but use carefully","Supported only with 1 base","Requires virtual"],ans:1,code:"class C : public A, public B {};"},
        {q:"Protected access means:",opts:["Public to all","Private always","Accessible in class and derived classes","Accessible in same file"],ans:2,code:"protected:\n    int id;"}
      ]
    },
    {
      id:'cpp_stl', icon:'📚', title:'STL — Standard Template Library',
      meta:'Intermediate · ~30 min',
      content:`
<div class="t-section"><h3>Vector</h3>
<pre class="code-block">#include &lt;vector&gt;
#include &lt;algorithm&gt;

vector&lt;int&gt; v = {5,2,8,1,9,3};
v.push_back(7);
v.pop_back();
sort(v.begin(), v.end());
reverse(v.begin(), v.end());

// Range-based for loop
for (const auto &x : v) cout &lt;&lt; x &lt;&lt; " ";

// Find
auto it = find(v.begin(), v.end(), 8);
if (it != v.end()) cout &lt;&lt; "Found at: " &lt;&lt; (it - v.begin());</pre>
</div>
<div class="t-section"><h3>Map, Set, Queue, Stack</h3>
<pre class="code-block">#include &lt;map&gt;
#include &lt;set&gt;
#include &lt;queue&gt;
#include &lt;stack&gt;

map&lt;string,int&gt; freq;
freq["apple"]++;  freq["banana"] = 3;
for (auto &[k,v] : freq) cout &lt;&lt; k &lt;&lt; ": " &lt;&lt; v &lt;&lt; "\n";

set&lt;int&gt; s = {3,1,4,1,5,9};  // {1,3,4,5,9} — unique sorted
s.insert(2);
s.erase(4);

queue&lt;string&gt; q;
q.push("Alice"); q.push("Bob");
cout &lt;&lt; q.front(); q.pop();

stack&lt;int&gt; stk;
stk.push(10); stk.push(20);
cout &lt;&lt; stk.top(); stk.pop();</pre>
</div>
<div class="t-section"><h3>Templates</h3>
<pre class="code-block">template&lt;typename T&gt;
T maxVal(T a, T b) { return a > b ? a : b; }

cout &lt;&lt; maxVal(3, 7);       // int
cout &lt;&lt; maxVal(3.5, 2.1);   // double
cout &lt;&lt; maxVal('a', 'z');   // char

// Template class
template&lt;typename T&gt;
class Stack {
    vector&lt;T&gt; data;
public:
    void push(T val) { data.push_back(val); }
    T    pop()  { T v=data.back(); data.pop_back(); return v; }
    bool empty() const { return data.empty(); }
};</pre>
</div>`,
      questions:[
        {q:"vector.push_back(x) does:",opts:["Adds x at front","Removes last","Returns x","Adds x at end"],ans:3,code:"v.push_back(10);"},
        {q:"sort(v.begin(),v.end()) sorts:",opts:["Descending","Only ints","Ascending by default","Randomly"],ans:2,code:"sort(v.begin(), v.end());"},
        {q:"map stores:",opts:["Unique values only","Sorted key-value pairs","Unordered pairs","Duplicate keys"],ans:1,code:"map<string,int> m;"},
        {q:"set automatically:",opts:["Allows duplicates","Sorts and removes duplicates","Only stores ints","Is unordered"],ans:1,code:"set<int> s = {3,1,4,1,5};  // {1,3,4,5}"},
        {q:"queue is:",opts:["LIFO","Random access","FIFO","Priority-based always"],ans:2,code:"q.push(x); q.front(); q.pop();"},
        {q:"stack.top() does:",opts:["Removes top","Returns and removes top","Returns top without removing","Returns bottom"],ans:2,code:"stk.top()  // peek"},
        {q:"Template<typename T> means:",opts:["Only for T type","Generic function for any type","Template class only","Requires T to be int"],ans:1,code:"template<typename T> T max(T a, T b)"},
        {q:"unordered_map vs map — difference:",opts:["Same","unordered_map is sorted","unordered_map is hash-based, O(1) avg","map is faster"],ans:2,code:"unordered_map<string,int> freq;"},
        {q:"v.end() points to:",opts:["Last element","First element","One past last element","NULL"],ans:2,code:"v.end()  // past-the-end iterator"},
        {q:"auto &[k,v] in range-based for is:",opts:["Error in C++","Structure binding (C++17)","Only for maps","Pointer syntax"],ans:1,code:"for(auto &[k,v]: map) { }"}
      ]
    },
    {
      id:'cpp_modern', icon:'🚀', title:'Modern C++ (C++11–C++23)',
      meta:'Advanced · ~35 min',
      content:`
<div class="t-section"><h3>Smart Pointers</h3>
<pre class="code-block">#include &lt;memory&gt;

// unique_ptr — sole ownership
auto u = make_unique&lt;int&gt;(42);
cout &lt;&lt; *u;  // 42
// auto u2 = u;  // ERROR — can't copy

// shared_ptr — shared ownership
auto s1 = make_shared&lt;string&gt;("Hello");
auto s2 = s1;   // both point to same string
cout &lt;&lt; s1.use_count();  // 2

// weak_ptr — doesn't own, prevents circular refs
weak_ptr&lt;string&gt; w = s1;</pre>
</div>
<div class="t-section"><h3>Lambda Expressions</h3>
<pre class="code-block">// [capture](params) -> return_type { body }
auto add = [](int a, int b) { return a + b; };
cout &lt;&lt; add(3,4);   // 7

// Capture by value and reference
int x = 10;
auto f = [x, &y=x]() { return x + y; };

// With STL
vector&lt;int&gt; nums = {5,2,8,1,9,3};
sort(nums.begin(), nums.end(), [](int a, int b){ return a > b; });
// sort descending</pre>
</div>
<div class="t-section"><h3>Move Semantics</h3>
<pre class="code-block">vector&lt;int&gt; createBig() {
    vector&lt;int&gt; v(1000000, 0);
    return v;   // NRVO — compiler optimizes
}

string s1 = "Hello World";
string s2  = move(s1);    // s1 is now empty, s2 has data
// move is O(1) — no copy, just transfers ownership</pre>
</div>`,
      questions:[
        {q:"unique_ptr ownership:",opts:["Shared with others","Cannot be copied — sole owner","Can be copied freely","Is a raw pointer"],ans:1,code:"auto u = make_unique<int>(42);"},
        {q:"shared_ptr use_count() returns:",opts:["Memory size","How many shared_ptrs own the resource","Pointer value","Reference count of weak_ptrs"],ans:1,code:"s.use_count()  // how many share ownership"},
        {q:"Lambda capture [&] captures:",opts:["Nothing","All by value","All by reference","Only local"],ans:2,code:"[&]() { /* use any local var by ref */ }"},
        {q:"std::move() does:",opts:["Copies object","Moves file pointer","Transfers ownership (cast to rvalue)","Deletes object"],ans:2,code:"string s2 = move(s1);"},
        {q:"make_unique is preferred over 'new' because:",opts:["Faster","Exception-safe, no manual delete","Same thing","Only works in C++14+"],ans:1,code:"auto p = make_unique<Foo>();"},
        {q:"nullptr in modern C++ vs NULL:",opts:["Same","nullptr is type-safe (nullptr_t)","NULL is safer","nullptr is deprecated"],ans:1,code:"int *p = nullptr;  // preferred"},
        {q:"constexpr function is evaluated:",opts:["At runtime only","At link time","At compile time if possible","Never"],ans:2,code:"constexpr int sq(int x) { return x*x; }"},
        {q:"Range-based for loop requires:",opts:["Array only","begin() and end() (iterable)","Vector only","Index variable"],ans:1,code:"for(auto x : container) { }"},
        {q:"std::optional<T> holds:",opts:["Pointer to T","Either a T value or nothing","Array of T","Two T values"],ans:1,code:"optional<int> val = nullopt;"},
        {q:"Structured bindings auto[a,b]=pair is:",opts:["Error","C++17 feature","C++11 only","Same as make_pair"],ans:1,code:"auto [x,y] = make_pair(1,2);"}
      ]
    }
  ]
};
if (!window.ALL_COURSES) window.ALL_COURSES = [];
window.ALL_COURSES.push(window.CPP_COURSE);
})();
