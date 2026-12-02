#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct heap_t {
    size_t length;
    size_t size;
    char **data;
} heap;

heap* heap_manager;

int get_num() {
    char buf[8];
    fgets(buf, sizeof(buf), stdin);
    return atoi(buf);
}

void create_heap() {
    heap_manager = malloc(sizeof(heap));
    heap_manager->size = 16;
    heap_manager->data = malloc(sizeof(void *) * heap_manager->size);
    heap_manager->length = 0;
}

void heap_alloc() {
    printf("Kich thuoc: ");
    unsigned int size = (unsigned int)get_num();
    char* ptr = NULL;
    int length = 0;

    if (size == 0 || size > 0x100) {
        puts("Kich thuoc khong hop le.");
        return;
    }

    if (heap_manager->size == heap_manager->length) {
        heap_manager->size = 2 * heap_manager->size;
        heap_manager->data = realloc(heap_manager->data, sizeof(void*) * heap_manager->size);
    }

    ptr = (char*)malloc(size);
    if (ptr == NULL) {
        puts("heap_alloc that bai.");
    }

    heap_manager->data[heap_manager->length] = ptr;
    printf("Du lieu: ");
    read(0, ptr, size);
    length = strlen(ptr);
    memset(&ptr[length], 0, size - length);
    heap_manager->length++;
}

void  heap_reduce() {
    heap_manager->size = heap_manager->length;
    heap_manager->data = realloc(heap_manager->data, sizeof(void *) * heap_manager->size);
}

void heap_free() {
    printf("So thu tu: ");
    unsigned int idx = (unsigned int)get_num();
    void* ptr = NULL;

    if (idx >= heap_manager->length || heap_manager->data[idx] == NULL) {
        puts("So thu tu khong hop le.");
        return;
    }

    free(heap_manager->data[idx]);
    heap_manager->length--;

    for (int i = idx; i < heap_manager->length; i++) {
        heap_manager->data[i] = heap_manager->data[i + 1];
    }

    heap_manager->data[heap_manager->length] = NULL;
}

void heap_show() {
    printf("So thu tu: ");
    unsigned int idx = (unsigned int)get_num();
    void* ptr = NULL;

    if (idx >= heap_manager->length || heap_manager->data[idx] == NULL) {
        puts("So thu tu khong hop le.");
        return;
    }

    printf("Du lieu: %s\n", heap_manager->data[idx]);
}

void show_name(char* name) {
    printf("Ten cua ban la: %s", name);
    free(name);
}

void menu() {
    puts("\nMenu");
    puts("1. Alloc");
    puts("2. Free");
    puts("3. Reduce");
    puts("4. Show");
    puts("5. Show name");
    printf("> ");
}

int main() {
    int choice;
    unsigned int idx;
    char* name = NULL;
    unsigned int size = 0;
    int n = 0;

    setvbuf(stdin, NULL, _IONBF, 0);
    setvbuf(stdout, NULL, _IONBF, 0);
    setvbuf(stderr, NULL, _IONBF, 0);

    printf("1 mon qua gui toi PWNer: %p\n", setvbuf);
    printf("Do dai ten: ");
    size = get_num();
    if (size == 0) {
        puts("Ten khong hop le.");
        exit(-1);
    }

    name = malloc(size);
    if (name == NULL) {
        printf("Khong the khoi tao ten.");
        exit(-1);
    }

    printf("Ten cua ban: ");
    n = read(0, name, size - 1);
    name[strlen(name)] = '\0';

    create_heap();
    while (1) {
        menu();
        choice = get_num();
        switch (choice) {
        case 1:
            heap_alloc();
            break;
        case 2:
            heap_free();
            break;
        case 3:
            heap_reduce();
            break;
        case 4:
            heap_show();
            break;
        case 5:
            if (name != NULL) {
                show_name(name);
                name = NULL;
            }

            break;
        default:
            printf("Lua chon khong hop le");
            break;
        }
    }
}
