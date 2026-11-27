#include <bits/stdc++.h>
using namespace std;

#define fast_io ios_base::sync_with_stdio(false); cin.tie(NULL);

int k(int n)
{
    if(n<2) return 0;
    else 
    {
        for(int i=2;i<=n/i;i++)
        {
            if(n%i==0) return 0;
        }
    } return 1;
}



int main() 
{
    freopen("input.txt", "r", stdin);
     freopen("output.txt", "w", stdout);
    
    char c;
    while(cin>>c)
    {
    if((c-'0')%2==0) cout<<c;
    }  
}
 