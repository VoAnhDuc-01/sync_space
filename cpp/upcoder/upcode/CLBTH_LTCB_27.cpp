#include <bits/stdc++.h>
using namespace std;
using ll=unsigned long long;

int main() {
   //  freopen("input.txt", "r", stdin);
   //  freopen("output.txt", "w", stdout);
    string s;cin>>s;int d=0;
    map<char,int> mp;
    for(char c:s)
    {
        mp[c]++;
    }
    for(char c:s)
    {
       if(mp[c]==1) d++;
//cout<<c<<" "<<mp[c]<<endl;
    }


    cout<<d;
}