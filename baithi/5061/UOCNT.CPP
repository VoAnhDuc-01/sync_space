#include <bits/stdc++.h>
using namespace std;
#define MAX 10001
#define INF 1e9
#define ll long long
#define F(i,a,b) for(long long i=a;i<=b;i++)
ll n,dem, tong;
bool ngto(ll n){
	F(i,2,sqrt(n))
		if(n%i==0)
			return false;
	return true;
}
int main(){
	freopen("UOCNT.INP","r",stdin);
	freopen("UOCNT.OUT", "w", stdout);
	cin>>n;
	F(i,2,n){
		if(n%i==0 and ngto(i))
			tong+= i;
	}
	cout<<tong;
}

