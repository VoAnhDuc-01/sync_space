#include<bits/stdc++.h>
#include<cmath>
using namespace std;
const long long maxn = 1e7;
long long prime[maxn];

long long n, res;
void sang_nt(long long n)
{
	for(int i=0; i<=n; i++){
		prime[i] = 1;
	}
	prime[0] = prime[1] = 0;
	for(long long i=2; i<=sqrt(n); i++){
		if(prime[i]==1){
			for(long long j=i*i; j<=n; j+=i){
				prime[j] =0;
			}
		}
	}
}


int main()
{
	freopen("UOCNT.INP", "r", stdin);
	freopen("UOCNT.OUT", "w", stdout);
	cin >> n;
	sang_nt(n);
	for(long long i=2;i<=n; i++){
		if(n%i==0 && prime[i]==true){
			res+=i;
		}
	}
	cout << res; 
}



