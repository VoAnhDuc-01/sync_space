#include<bits/stdc++.h>
using namespace std;

long long n;

long long nt(long long n){
	long long res=0;
	if(n%2==0){
		res+=2;
		while(n%2==0)n/=2;
	}
	long long k=sqrt(n);
	for(long long i=3; i<=k; i+=2){
		if(n%i==0){
			res+=i;
			while(n%i==0)n/=i;
		}
	}
	if(n>2)res+=n;
	return res;
}

int main(){
	ios_base::sync_with_stdio(false);
	cin.tie(0);
	cout.tie(0);
	freopen("UOCNT.INP","r",stdin);
	freopen("UOCNT.OUT","w",stdout);
	cin>>n;
	cout<<nt(n);
}
