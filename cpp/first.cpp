#include <bits/stdc++.h>
using namespace std;
using ll=unsigned long long;

int main() {
     freopen("input.txt", "r", stdin);
     freopen("output.txt", "w", stdout);
    int n;int d=0;ll tich=1;map<int,int> mp;
    while(cin>>n)
    {
        if(1<= n and n <= 9)
        {
            mp[n]++;
        }
        else {
            cout<<-1; return 0;}
    } 

    d=mp.size();

    for(int i=1;i<=d;i++)
    {
        tich*=i;
    } cout<<tich;
}