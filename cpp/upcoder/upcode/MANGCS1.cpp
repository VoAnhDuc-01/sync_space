#include <iostream>
using namespace std;

int main() {
    int pos, x;
    cin >> pos >> x;
    int a[101];int n= ;
    while (cin >> a[n]) n++;
    for (int i = n; i>pos;i--) a[i] = a[i-1];
    a[pos] = x;n++;
    for (int i = 0; i < n;i++) cout<<a[i]<< " ";
    return 0;
}
