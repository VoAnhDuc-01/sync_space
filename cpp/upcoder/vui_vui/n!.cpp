#include <bits/stdc++.h>
using namespace std;
using ll=unsigned long long;
int main()
{
    ll n;cin>>n;ll t=1;
    for(int i=1;i<=n;i++){
        t*=i;
    } cout<<t;
}
