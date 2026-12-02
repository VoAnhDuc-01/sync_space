#include <bits/stdc++.h>
using namespace std;
using ll=unsigned long long;

int main() {
    int n;
    cin >> n;

    bitset<32> b(n);
    string bin = b.to_string();
    size_t fi = bin.find('1');
    cout << bin.substr(fi) ;
   

    return 0;
}