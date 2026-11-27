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
    string s;while(cin>>s)
    {int t=0;
        for(auto &x:s) 
            {
                if(k(x-'0')) t+=(x-'0');
                
            }  cout<<t<<endl; 
    }     
}
 