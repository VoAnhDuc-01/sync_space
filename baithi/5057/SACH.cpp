#include <bits/stdc++.h>
using namespace std;
bool doixung(string s){
	string s1 = "";
	for (int i = s.size() - 1; i >= 0; i--)	s1 += s[i];
	if (s1==s) return true;
	else return false;
}
int main(){
	freopen("SACH.inp" , "r" , stdin);
	freopen("SACH.out" , "w" , stdout);
	int a, b;
	string s,s1; cin >> s;
	int q; cin >> q;
	int dem = 0;
	while (dem < q){
		cin >> a >> b;
		for (int i = a-1; i < b; i++) s1 += s[i];
		cout << doixung(s1) << endl;
		s1 = "";
		dem ++;
	}
}
