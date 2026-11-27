#include <bits/stdc++.h>
using namespace std;
const long long maxn=1e7+1;
long long n,k=0;
long long snt(long long n){
	if(n<2) return 0;
	for(long i=2;i<=sqrt(n);i++){
		if(n%i==0) return 0;
	}
	return 1;
}
int main(){
	freopen("UOCNT.inp","r",stdin);
	freopen("UOCNT.out","w",stdout);
	cin>>n;
	long long n1=n;
	for(int i=2;i*i<=n;i++){
		if(n%i==0){
			if(snt(i)){
				k+=i;
			}
			if(snt(n/i)){
				k+=n/i;
			}	
		}
			
	}
	if(k==0) cout<<n1;
	else cout<<k;
}
